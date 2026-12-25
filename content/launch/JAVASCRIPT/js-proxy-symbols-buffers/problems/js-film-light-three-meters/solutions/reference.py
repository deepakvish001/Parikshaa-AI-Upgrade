import sys


def clamp(v):
    if v <= 0:
        return 0
    if v >= 255:
        return 255
    return round(v)


def main():
    t = sys.stdin.read().split()
    n, q = int(t[0]), int(t[1])
    meters = [[0, 0, 0] for _ in range(n)]
    out = []
    for k in range(q):
        op, i, x = t[2 + 3 * k], int(t[3 + 3 * k]) - 1, float(t[4 + 3 * k])
        m = meters[i]
        v = [x, x, x] if op == "SET" else [m[0] + x, m[1] + x, m[2] + x]
        m[0] = clamp(v[0])
        m[1] = int(v[1]) % 256
        m[2] = (int(v[2]) + 128) % 256 - 128
        out.append(f"{m[0]} {m[1]} {m[2]}")
    print("\n".join(out))


main()
