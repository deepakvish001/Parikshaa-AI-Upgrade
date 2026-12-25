import sys


def main():
    data = sys.stdin.read().split()
    pos = 1
    effects = []
    out = []

    def use(e, x):
        kind, k = e[0], e[1]
        if kind == "add":
            return x + k
        if kind == "cap":
            return x if x < k else k
        if kind == "rise":
            e[2] += 1
            return x + k * e[2]
        old = e[3]
        e[3] = x
        return old

    for _ in range(int(data[0])):
        op = data[pos]
        if op == "M":
            k = int(data[pos + 2])
            effects.append([data[pos + 1], k, 0, k])
            pos += 3
        elif op == "U":
            out.append(use(effects[int(data[pos + 1]) - 1], int(data[pos + 2])))
            pos += 3
        else:
            m = int(data[pos + 1])
            x = int(data[pos + 2 + m])
            for t in range(m):
                x = use(effects[int(data[pos + 2 + t]) - 1], x)
            out.append(x)
            pos += 3 + m
    print("\n".join(map(str, out)))


main()
