import sys


def main():
    s = sys.stdin.readline().strip()
    n = len(s)
    parts = {s[i:j] for i in range(n) for j in range(i + 1, n + 1)}
    print(sum(1 for t in parts if s.count(t) >= 3))


main()
