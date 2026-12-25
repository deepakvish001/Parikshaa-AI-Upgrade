import sys


class TuckLine:
    # join(s, c), serve() -> student or -1, leave(s).
    def __init__(self):
        size = 100001
        self.ahead = [0] * size
        self.behind = [0] * size
        self.group = [0] * size
        self.tail = [0] * size
        self.head = self.last = 0

    def join(self, s, c):
        if self.group[s]:
            return
        a = self.tail[c] or self.last
        b = self.behind[a] if a else self.head
        self.ahead[s], self.behind[s], self.group[s] = a, b, c
        if a:
            self.behind[a] = s
        else:
            self.head = s
        if b:
            self.ahead[b] = s
        else:
            self.last = s
        self.tail[c] = s

    def leave(self, s):
        c = self.group[s]
        if not c:
            return
        a, b = self.ahead[s], self.behind[s]
        if self.tail[c] == s:
            self.tail[c] = a if a and self.group[a] == c else 0
        if a:
            self.behind[a] = b
        else:
            self.head = b
        if b:
            self.ahead[b] = a
        else:
            self.last = a
        self.group[s] = 0

    def serve(self):
        s = self.head
        if not s:
            return -1
        self.leave(s)
        return s


def main():
    data = sys.stdin.read().split("\n")
    line = TuckLine()
    out = []
    for row in data[1 : int(data[0]) + 1]:
        part = row.split()
        served = None
        if part[0] == "J":
            line.join(int(part[1]), int(part[2]))
        elif part[0] == "L":
            line.leave(int(part[1]))
        else:
            served = line.serve()
            out.append(served)
        front = line.head  # viz: op
    print("\n".join(map(str, out)))


main()
