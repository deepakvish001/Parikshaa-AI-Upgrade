def place(key, parts):
    """The partition of a key: the sum of its character codes, modulo parts."""
    return sum(ord(c) for c in key) % parts


class Log:
    def __init__(self, parts):
        self.rows = [[] for _ in range(parts)]
        self.at = {}
        self.saved = {}
        self.fresh = set()

    def append(self, key, text):
        part = place(key, len(self.rows))
        self.rows[part].append(text)
        return (part, len(self.rows[part]) - 1)

    def join(self, group, start):
        first = [len(row) if start == "new" else 0 for row in self.rows]
        self.at[group] = first
        self.saved[group] = list(first)
        if start == "new":
            self.fresh.add(group)

    def read(self, group, part, limit):
        begin = self.at[group][part]
        texts = self.rows[part][begin:begin + limit]
        self.at[group][part] = begin + len(texts)
        return texts

    def commit(self, group):
        self.saved[group] = list(self.at[group])
        self.fresh.discard(group)

    def restart(self, group):
        self.at[group] = list(self.saved[group])
        if group in self.fresh:
            self.at[group] = [len(row) for row in self.rows]

    def lag(self, group):
        return sum(len(row) - offset for row, offset in zip(self.rows, self.saved[group]))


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
