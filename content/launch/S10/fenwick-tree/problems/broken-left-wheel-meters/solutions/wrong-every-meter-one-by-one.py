import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    a = [int(v) for v in data[2:2 + n]]
    out = []
    at = 2 + n
    for _ in range(q):
        t, u, v = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        if t == 1:
            for i in range(u - 1, v):
                digits = list(str(a[i]))
                digits[0] = "0"
                a[i] = int("".join(digits))
        elif t == 2:
            a[u - 1] = v
        else:
            total = 0
            for i in range(u - 1, v):
                total += a[i]
            out.append(total)
    print(*out)


main()
