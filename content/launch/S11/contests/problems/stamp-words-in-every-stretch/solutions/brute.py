import sys


def main():
    data = sys.stdin.read().split()
    n, k, s = int(data[0]), int(data[1]), data[2]
    words = {s[i:j] for i in range(n) for j in range(i + 1, n + 1)}
    stretches = [s[a:a + k] for a in range(n - k + 1)]
    print(sum(1 for w in words if all(w in t for t in stretches)))


main()
