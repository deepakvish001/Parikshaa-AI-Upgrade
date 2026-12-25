import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    line = data[2:2 + n]
    out = []
    at = 2 + n
    for _ in range(q):
        op, pos, k = data[at], int(data[at + 1]), int(data[at + 2])
        at += 3
        got = []
        rest = []
        for i, name in enumerate(line, 1):
            if pos <= i < pos + k:
                got.append(name)
            else:
                rest.append(name)
        if op == "take":
            line = rest
        out.append(" ".join(got) if got else "-")
    out.append(" ".join(line) if line else "-")
    print("\n".join(out))


main()
