import sys


def phi(x):
    return 1.0 + x if x >= 0 else 1.0 / (1.0 - x)


def long_talk(Q, K, V, start):
    out = []
    for i in range(len(Q)):
        top = [0.0] * len(V[0])
        bottom = 0.0
        j = i
        while True:
            w = sum(phi(a) * phi(b) for a, b in zip(Q[i], K[j]))
            bottom += w
            for c in range(len(top)):
                top[c] += w * V[j][c]
            if start[j] == 1:
                break
            j -= 1
        out.append([x / bottom for x in top])
    return out


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, m = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        start = [int(x) for x in data[at:at + n]]
        at += n
        tables = []
        for wide in (d, d, m):
            rows = []
            for _ in range(n):
                rows.append([float(x) for x in data[at:at + wide]])
                at += wide
            tables.append(rows)
        for row in long_talk(tables[0], tables[1], tables[2], start):
            print(" ".join("%.6f" % x for x in row))


main()
