import sys


def edges(rows, H, W):
    found = []
    for r in range(H):
        for c in range(W):
            if rows[r][c] != "1":
                continue
            for y, x in ((r - 1, c), (r + 1, c), (r, c - 1), (r, c + 1)):
                if y < 0 or y >= H or x < 0 or x >= W or rows[y][x] == "0":
                    found.append((r, c))
                    break
    return found


def share(some, others, tenths):
    good = 0
    for r, c in some:
        if any(100 * ((r - y) ** 2 + (c - x) ** 2) <= tenths * tenths for y, x in others):
            good += 1
    return good / len(some)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        H, W, Q = [int(x) for x in data[at:at + 3]]
        at += 3
        tenths = [round(float(x) * 10) for x in data[at:at + Q]]
        at += Q
        T = edges(data[at:at + H], H, W)
        G = edges(data[at + H:at + 2 * H], H, W)
        at += 2 * H
        for d in tenths:
            if not T and not G:
                p = q = f = 1.0
            elif not T or not G:
                p = q = f = 0.0
            else:
                p, q = share(G, T, d), share(T, G, d)
                f = 2 * p * q / (p + q) if p + q > 0 else 0.0
            print("%.6f %.6f %.6f" % (p, q, f))


main()
