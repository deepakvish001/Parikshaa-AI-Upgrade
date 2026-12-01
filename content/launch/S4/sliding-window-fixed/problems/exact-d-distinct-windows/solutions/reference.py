import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, k, d = int(data[0]), int(data[1]), int(data[2])
    a = [int(x) for x in data[3:3 + n]]
    cnt = {}        # song id -> how many times it plays inside the window; only counts > 0 are kept
    distinct = 0    # number of keys in cnt = different songs in the window
    good = 0
    for i in range(n):
        x = a[i]                          # song i comes in
        if cnt.get(x, 0) == 0:
            distinct += 1
        cnt[x] = cnt.get(x, 0) + 1
        if i >= k:
            y = a[i - k]                  # song i - k goes out
            cnt[y] -= 1
            if cnt[y] == 0:
                del cnt[y]
                distinct -= 1   # viz: erase
        if i >= k - 1:
            if distinct == d:
                good += 1
            s = i - k + 1   # viz: window
    print(good)


main()
