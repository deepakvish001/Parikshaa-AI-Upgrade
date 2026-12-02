import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    w = [int(x) for x in data[2:2 + n]]
    # cnt[r] = how many crates leave remainder r when the load is divided by k
    cnt = {}
    for x in w:
        r = x % k
        cnt[r] = cnt.get(r, 0) + 1   # viz: count
    pairs = 0
    for r in sorted(cnt):
        s = (k - r) % k   # the remainder a partner must leave
        if r == s:
            pairs += cnt[r] // 2   # viz: self
        elif r < s:
            other = cnt.get(s, 0)
            pairs += min(cnt[r], other)   # viz: match
    print(pairs)


main()
