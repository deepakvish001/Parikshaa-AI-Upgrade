class StockServer:
    def __init__(self, shared, life):
        # TODO: the shared cache, your local cache, and what the server has seen
        pass

    def read(self, now, seed):
        return None

    def answer(self, now, seed, packets, version):
        pass

    def message(self, now, seed, version):
        pass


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
