import sys


def main():
    data = sys.stdin.read().split()
    s = data[0]
    n = len(s)
    q = int(data[1])
    for t in range(q):
        i = int(data[2 + 2 * t]) - 1
        d = int(data[3 + 2 * t])
        best = 0
        for j in range(n):
            if abs(i - j) >= d:
                length = 0
                while i + length < n and j + length < n and s[i + length] == s[j + length]:
                    length += 1
                best = max(best, length)
        print(best)


main()
