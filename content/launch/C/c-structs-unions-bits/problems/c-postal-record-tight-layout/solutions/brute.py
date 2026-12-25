import sys

def main():
    t = sys.stdin.read().split()
    n = int(t[0])
    sizes = {"char": 1, "short": 2, "int": 4, "double": 8}
    ms = [(t[1 + 3 * i], sizes[t[2 + 3 * i]], int(t[3 + 3 * i])) for i in range(n)]

    def place(order):
        pos = 0
        offs = []
        big = max(a for _, a, _ in order)
        for _, a, c in order:
            while pos % a:
                pos += 1
            offs.append(pos)
            pos += a * c
        while pos % big:
            pos += 1
        return pos, offs

    new = []
    for s in (8, 4, 2, 1):
        for m in ms:
            if m[1] == s:
                new.append(m)
    size, offs = place(new)
    print(place(ms)[0], size)
    for m, o in zip(new, offs):
        print(m[0], o)

main()
