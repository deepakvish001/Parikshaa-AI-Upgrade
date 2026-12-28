import sys


def middle(values):
    v = sorted(values)
    h = len(v) // 2
    return v[h] if len(v) % 2 else (v[h - 1] + v[h]) / 2


def next_fortnight(sales):
    n = len(sales)
    slopes = []
    for a in range(n):
        for b in range(a + 7, n, 7):
            slopes.append((sales[b] - sales[a]) / (b - a))
    slope = middle(slopes)
    flat = [v - slope * i for i, v in enumerate(sales)]
    level = [middle(flat[w::7]) for w in range(7)]
    return [level[i % 7] + slope * i for i in range(n, n + 14)]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at + 2])
        at += 3
        sales = [float(v) for v in data[at:at + n]]
        at += n
        print(" ".join("%.3f" % v for v in next_fortnight(sales)))


main()
