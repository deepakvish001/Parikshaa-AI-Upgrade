import sys


def closest_songs(table, query, k):
    found = []
    qq = sum(b * b for b in query)
    for i, row in enumerate(table):
        dot = sum(a * b for a, b in zip(row, query))
        xx = sum(a * a for a in row)
        s = dot / (xx ** 0.5 * qq ** 0.5) if xx > 0 and qq > 0 else 0.0
        found.append((-round(s, 9), i))
    found.sort()
    return [(i, -s) for s, i in found[:k]]


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n, d, k = data[at:at + 3]
        at += 3
        query = data[at:at + d]
        at += d
        table = [data[at + i * d:at + i * d + d] for i in range(n)]
        at += n * d
        best = closest_songs(table, query, k)
        print(" ".join(str(i) for i, _ in best))
        print(" ".join("%.6f" % s for _, s in best))


main()
