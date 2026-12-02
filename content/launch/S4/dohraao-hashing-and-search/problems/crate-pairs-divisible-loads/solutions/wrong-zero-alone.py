import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    w = [int(x) for x in data[2:2 + n]]
    cnt = {}
    for x in w:
        cnt[x % k] = cnt.get(x % k, 0) + 1
    pairs = 0
    for r in cnt:
        s = k - r   # Mistake: for r = 0 the partner remainder is 0, not k, so crates of remainder 0 never pair
        if r == s:
            pairs += cnt[r] // 2
        elif r < s:
            pairs += min(cnt[r], cnt.get(s, 0))
    print(pairs)


main()
