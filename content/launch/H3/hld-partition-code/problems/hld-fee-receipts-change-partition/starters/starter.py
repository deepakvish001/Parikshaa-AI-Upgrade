def code(key):
    """The hash of the statement: a number from 0 to 9940."""
    h = 0
    for c in key:
        h = (h + ord(c)) ** 3 % 9941
    return h


class Partitions:
    def __init__(self, count):
        # TODO: the count, and what is stored
        pass

    def put(self, key):
        return 0

    def resize(self, count):
        return []

    def loads(self):
        return []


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
