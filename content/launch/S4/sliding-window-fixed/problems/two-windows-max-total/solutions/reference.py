import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    v = [int(x) for x in data[2:2 + n]]
    # w[s] = v[s] + ... + v[s + k - 1], the visitors of the block that starts on day s (0-based)
    w = [0] * (n - k + 1)
    cur = 0
    for i in range(n):
        cur += v[i]                # day i comes in
        if i >= k:
            cur -= v[i - k]        # day i - k goes out
        if i >= k - 1:
            s = i - k + 1
            w[s] = cur   # viz: window
    # second block starts at s >= k; the first block can be any start 0..s - k
    left_best = 0
    ans = 0
    for s in range(k, n - k + 1):
        left_best = max(left_best, w[s - k])
        ans = max(ans, left_best + w[s])   # viz: pair
    print(ans)


main()
