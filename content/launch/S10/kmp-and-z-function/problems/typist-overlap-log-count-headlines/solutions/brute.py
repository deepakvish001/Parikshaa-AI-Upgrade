import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, K, p = data[0], data[1], data[2:]
    total = 0
    s = []

    def walk(letters, ways):
        nonlocal total
        i = len(s)
        if i == n:
            total += ways
            return
        for c in range(letters + 1):
            fresh = c == letters
            if fresh and letters >= K:
                continue
            s.append(c)
            best = 0
            for L in range(i, 0, -1):
                if s[:L] == s[i + 1 - L:]:
                    best = L
                    break
            if best == p[i]:
                walk(letters + fresh, ways * (K - letters) if fresh else ways)
            s.pop()

    walk(0, 1)
    print(total % 1000000007)


main()
