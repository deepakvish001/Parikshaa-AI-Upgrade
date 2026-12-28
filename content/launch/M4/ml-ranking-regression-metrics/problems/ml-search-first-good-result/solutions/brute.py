import sys


def at_k(rows, k):
    hits = 0
    total = 0.0
    for row in rows:
        place = 0
        for good in row:
            place += 1
            if place > k:
                break
            if good == "1":
                hits += 1
                total += 1.0 / place
                break
    return hits / len(rows), total / len(rows)


def main():
    lines = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(lines[0])):
        q, m, c = map(int, lines[at].split())
        rows = [lines[at + 1 + i].split() for i in range(q)]
        for k in lines[at + 1 + q].split():
            print("%.6f %.6f" % at_k(rows, int(k)))
        at += q + 2


main()
