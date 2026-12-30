class StockServer:
    def __init__(self, shared, life):
        self.shared, self.life = shared, life
        self.local = {}  # seed: (packets, version, the second it ends)
        self.seen = {}  # seed: the highest version seen

    def see(self, seed, version):
        """Remember the version; True if a copy with it is not old."""
        self.seen[seed] = max(version, self.seen.get(seed, 0))
        return version == self.seen[seed]

    def store(self, now, seed, packets, version):
        self.local[seed] = (packets, version, now + self.life)

    def read(self, now, seed):
        if seed in self.local:
            packets, version, end = self.local[seed]
            if now < end and version == self.seen[seed]:
                return packets, version
        copy = self.shared.get(seed)
        if copy is None:
            return None
        self.see(seed, copy[1])
        self.store(now, seed, *copy)
        return copy

    def answer(self, now, seed, packets, version):
        copy = self.shared.get(seed)
        if copy is not None:
            self.see(seed, copy[1])
        if self.see(seed, version):
            self.shared.put(seed, packets, version)
            self.store(now, seed, packets, version)

    def message(self, now, seed, version):
        self.see(seed, version)
        copy = self.shared.get(seed)
        if copy is not None and not self.see(seed, copy[1]):
            self.shared.delete(seed)


# ---- The program around your class. ----
class Shared:
    """The cache that all servers use."""

    def __init__(self):
        self.copies = {}

    def get(self, seed):
        return self.copies.get(seed)

    def put(self, seed, packets, version):
        self.copies[seed] = (packets, version)

    def delete(self, seed):
        self.copies.pop(seed, None)


def main():
    q = int(input())
    count, life = [int(x) for x in input().split()]
    shared = Shared()
    servers = [StockServer(shared, life) for _ in range(count)]
    database, asking = {}, {}
    for _ in range(q - 1):
        kind, now, *rest = input().split()
        now = int(now)
        if kind == "stock":
            seed, packets = rest
            database[seed] = (int(packets), database.get(seed, (0, 0))[1] + 1)
        elif kind == "read":
            name, server, seed = rest
            found = servers[int(server) - 1].read(now, seed)
            if found is None:
                asking[name] = (int(server) - 1, seed, *database[seed])
                print(name, "asks database")
            else:
                print(name, found[0], f"v{found[1]}")
        elif kind == "message":
            server, seed, version = rest
            servers[int(server) - 1].message(now, seed, int(version))
        elif rest[0] in asking:
            server, seed, packets, version = asking[rest[0]]
            servers[server].answer(now, seed, packets, version)
            print(rest[0], packets, f"v{version}")


main()
