import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    train = [[next(data)] for _ in range(n)]
    reg = list(train)
    out = []
    for _ in range(q):
        op = next(data)
        i = next(data) - 1
        if op == 1:
            j = next(data) - 1
            train[i][0], train[j][0] = train[j][0], train[i][0]
            out.append(f"{train[i][0]} {train[j][0]} {reg[i][0]} {reg[j][0]}")
        elif op == 2:
            reg[i][0] = max(0, reg[i][0] + next(data))
            out.append(f"{train[i][0]} {reg[i][0]}")
        else:
            reg[i] = [0]
            out.append(f"{train[i][0]} 0 {i + 1}")
    out.append(" ".join(str(c[0]) for c in train))
    out.append(" ".join(str(c[0]) for c in reg))
    print("\n".join(out))


main()
