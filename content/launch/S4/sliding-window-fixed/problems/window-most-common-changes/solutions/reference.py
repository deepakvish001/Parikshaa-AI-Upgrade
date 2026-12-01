import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    f = {}                 # colour -> tiles of that colour inside the window
    cnt = [0] * (k + 2)    # cnt[c] = how many colours have exactly c tiles inside the window
    maxf = 0               # the largest f[colour] inside the window
    best = k
    for i in range(n):
        x = a[i]                          # tile i comes in
        c = f.get(x, 0)
        if c > 0:
            cnt[c] -= 1                   # cnt[0] is not used
        f[x] = c + 1
        cnt[c + 1] += 1
        maxf = max(maxf, c + 1)
        if i >= k:
            y = a[i - k]                  # tile i - k goes out
            c = f[y]
            cnt[c] -= 1
            if c == maxf and cnt[c] == 0:
                maxf -= 1   # viz: drop
            f[y] = c - 1
            if c > 1:
                cnt[c - 1] += 1
        if i >= k - 1:
            best = min(best, k - maxf)   # viz: window
    print(best)


main()
