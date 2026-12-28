import sys
import math


def main():
    rows = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(rows[0])):
        n, size, many, k = map(int, rows[at].split())
        at += 1
        texts = [[int(x) for x in rows[at + i].split()] for i in range(n + many)]
        at += n + many
        book, asked = texts[:n], texts[n:]
        rare = []
        for w in range(size):
            holders = 0
            for page in book:
                if page[w] > 0:
                    holders += 1
            rare.append(math.log(n + 1) - math.log(holders + 0.5))
        for q in asked:
            scored = []
            for d, page in enumerate(book):
                both = one = two = 0.0
                for w in range(size):
                    a = math.log(q[w] + 1) * rare[w]
                    b = math.log(page[w] + 1) * rare[w]
                    both += a * b
                    one += a * a
                    two += b * b
                match = both / math.sqrt(one * two) if one > 0 and two > 0 else 0.0
                scored.append((-round(match, 9), d, match))
            scored.sort()
            print(" ".join("%d %.6f" % (d, match) for _, d, match in scored[:k]))


main()
