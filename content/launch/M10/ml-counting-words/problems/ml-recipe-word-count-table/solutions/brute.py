import sys


def main():
    rows = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(rows[0])):
        m, n_recipes, n_words = map(int, rows[at].split())
        where = rows[at + 1].split()
        what = rows[at + 2].split()
        at += 3
        table = [[0] * n_words for _ in range(n_recipes)]
        for d, w in zip(where, what):
            if w != "-1":
                table[int(d)][int(w)] += 1
        for row in table:
            print(*row)


main()
