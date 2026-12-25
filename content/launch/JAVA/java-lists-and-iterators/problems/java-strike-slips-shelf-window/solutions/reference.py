import sys


def main():
    d = sys.stdin.read().split()
    n, q = int(d[0]), int(d[1])
    row = d[2:2 + n]
    p = 2 + n
    out = []
    for _ in range(q):
        a, b = int(d[p]) - 1, int(d[p + 1])
        p += 2
        part = row[a:b]
        stay = []
        i = 0
        while i < len(part):
            if part[i] != "0":
                stay.append(part[i])
                i += 1
                continue
            if stay:
                stay.pop()
            i += 1
            if i < len(part) and part[i] != "0":
                i += 1
        row[a:b] = stay
        out.append(str(len(row)))
    out.append(" ".join(row) if row else "EMPTY")
    print("\n".join(out))


main()
