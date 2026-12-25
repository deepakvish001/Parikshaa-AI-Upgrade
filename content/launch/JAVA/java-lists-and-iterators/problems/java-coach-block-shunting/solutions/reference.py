import sys


def main():
    d = sys.stdin.read().split()
    n, q = int(d[0]), int(d[1])
    train = d[2:2 + n]
    p = 2 + n
    out = []
    for _ in range(q):
        kind, a, b = d[p], int(d[p + 1]) - 1, int(d[p + 2])
        p += 3
        block = train[a:b]
        rest = train[:a] + train[b:]
        if kind == "F":
            train = block + rest
        elif kind == "B":
            train = rest + block
        else:
            train = rest
        out.append(f"{len(train)} {train[0]} {train[-1]}" if train else "0")
    out.append(" ".join(train) if train else "EMPTY")
    print("\n".join(out))


main()
