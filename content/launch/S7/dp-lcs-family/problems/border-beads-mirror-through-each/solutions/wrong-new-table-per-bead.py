import sys


def main():
    s = sys.stdin.read().split()[0]
    n = len(s)
    answers = []
    for p in range(n):
        left, right = s[:p], s[p + 1:][::-1]
        best = 1
        prev = [0] * (len(right) + 1)
        for x in left:
            cur = [0] * (len(right) + 1)
            for j, y in enumerate(right, 1):
                cur[j] = prev[j - 1] + 1 if x == y else max(prev[j], cur[j - 1])
            prev = cur
        best = 2 * prev[-1] + 1
        for q in range(n):
            if q != p and s[q] == s[p]:
                i, j = min(p, q), max(p, q)
                word = s[i + 1:j]
                inner = [0] * (len(word) + 1)
                for x in word[::-1]:
                    diag = 0
                    for k, y in enumerate(word, 1):
                        up = inner[k]
                        inner[k] = diag + 1 if x == y else max(up, inner[k - 1])
                        diag = up
                a, b = s[:i], s[j + 1:][::-1]
                row = [0] * (len(b) + 1)
                for x in a:
                    diag = 0
                    for k, y in enumerate(b, 1):
                        up = row[k]
                        row[k] = diag + 1 if x == y else max(up, row[k - 1])
                        diag = up
                best = max(best, 2 * row[-1] + 2 + inner[-1])
        answers.append(best)
    print(*answers)


main()
