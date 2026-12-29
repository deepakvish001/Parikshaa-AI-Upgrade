def place(key, parts):
    """The partition of a key: the sum of its character codes, modulo parts."""
    return sum(ord(c) for c in key) % parts


class Log:
    def __init__(self, parts):
        # TODO: the partitions, and what you keep for each group
        self.parts = parts

    def append(self, key, text):
        return (place(key, self.parts), 0)

    def join(self, group, start):
        pass

    def read(self, group, part, limit):
        return []

    def commit(self, group):
        pass

    def restart(self, group):
        pass

    def lag(self, group):
        return 0


# ---- The program around your class. ----
def main():
    q = int(input())
    log = Log(int(input()))
    for _ in range(q - 1):
        call, *w = input().split()
        if call == "add":
            print(*log.append(w[0], w[1]))
        elif call == "join":
            log.join(w[0], w[1])
        elif call == "read":
            print(" ".join(log.read(w[0], int(w[1]), int(w[2]))) or "-")
        elif call == "commit":
            log.commit(w[0])
        elif call == "restart":
            log.restart(w[0])
        else:
            print(log.lag(w[0]))


main()
