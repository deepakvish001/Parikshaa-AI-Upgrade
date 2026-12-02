import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = data[1:1 + n]
    # Places are 1-based. Saplings i < j are on one slope when a[j] - a[i] == j - i,
    # that is a[i] - i == a[j] - j. So every sapling gets the key a[i] - i, and equal keys pair up.
    seen = {}
    ans = 0
    for i in range(1, n + 1):
        h = int(a[i - 1])
        key = h - i
        before = seen.get(key, 0)  # earlier saplings with the same key; get() does not insert
        ans += before
        seen[key] = before + 1  # viz: see
    sys.stdout.write(str(ans) + "\n")


main()
