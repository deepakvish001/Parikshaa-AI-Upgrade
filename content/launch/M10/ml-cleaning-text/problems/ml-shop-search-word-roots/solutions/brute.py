import sys


def root_of(word, table, rules, m):
    while True:
        for a, b in table:
            if a == word:
                return b
        pick = None
        for suffix, new in rules:
            stem = len(word) - len(suffix)
            if stem >= m and word[stem:] == suffix:
                if pick is None or len(suffix) > len(pick[0]):
                    pick = (suffix, new)
        if pick is None:
            return word
        word = word[:len(word) - len(pick[0])] + pick[1]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, r, q, m = [int(x) for x in data[at:at + 4]]
        at += 4
        rows = []
        for size in (n, r, q):
            rows.append([(data[at + 2 * i], data[at + 2 * i + 1]) for i in range(size)])
            at += 2 * size
        rules = [(a, "" if b == "-" else b) for a, b in rows[2]]
        roots = [root_of(w, rows[1], rules, m) for w, _ in rows[0]]
        over = under = apart = same = 0
        for i in range(n):
            for j in range(i):
                if rows[0][i][1] == rows[0][j][1]:
                    same += 1
                    if roots[i] != roots[j]:
                        under += 1
                else:
                    apart += 1
                    if roots[i] == roots[j]:
                        over += 1
        print(*roots)
        print("%d %.6f %d %.6f" % (over, over / apart if apart else 0, under, under / same if same else 0))


main()
