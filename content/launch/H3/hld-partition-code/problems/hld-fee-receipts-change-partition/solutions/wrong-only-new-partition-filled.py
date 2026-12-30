def code(key):
    """The hash of the statement: a number from 0 to 9940."""
    h = 0
    for c in key:
        h = (h + ord(c)) ** 3 % 9941
    return h


class Partitions:
    def __init__(self, count):
        self.count = count
        self.home = {}

    def put(self, key):
        if key not in self.home:
            self.home[key] = code(key) % self.count
        return self.home[key]

    def resize(self, count):
        before, self.count = self.count, count
        moves = []
        for key, old in self.home.items():
            new = code(key) % count
            if new != old and (new >= before or old >= count):
                moves.append((key, old, new))
        for key, old, new in moves:
            self.home[key] = new
        return moves

    def loads(self):
        result = [0] * self.count
        for partition in self.home.values():
            result[partition] += 1
        return result


# ---- The program around your class. ----
def main():
    q = int(input())
    store = Partitions(int(input()))
    keys = set()
    for _ in range(q - 1):
        word = input().split()
        if word[0] == "put":
            keys.add(word[1])
            print(word[1], store.put(word[1]))
        elif word[0] == "resize":
            moves = store.resize(int(word[1]))
            for key, old, new in moves:
                print(key, old, "->", new)
            print("moved", len(moves), "of", len(keys))
        else:
            print("loads", *store.loads())


main()
