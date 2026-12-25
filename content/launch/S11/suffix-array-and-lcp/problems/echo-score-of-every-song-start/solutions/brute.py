import sys


def main():
    s = sys.stdin.read().split()[0]
    n = len(s)
    score = [0] * n
    for i in range(n):
        for j in range(i + 1, n):
            length = 0
            while j + length < n and s[i + length] == s[j + length]:
                length += 1
            score[i] += length
            score[j] += length
    print(*score)


main()
