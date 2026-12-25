import sys


def main():
    s = sys.stdin.read().strip()
    n = len(s)
    answers = []
    for k in range(1, n + 1):
        best = [0] * (n + k + 1)
        for i in range(n - 1, -1, -1):
            best[i] = best[i + 1]
            if s[i:i + k] == s[:k]:
                best[i] = max(best[i], 1 + best[i + k])
        answers.append(best[0])
    print(*answers)


main()
