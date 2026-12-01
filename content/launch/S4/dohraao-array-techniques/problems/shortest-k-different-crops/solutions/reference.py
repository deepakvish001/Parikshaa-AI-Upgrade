import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    # cnt[c] = how many fields of the window a[l..r] grow crop c (crop codes are 1..max(a)).
    cnt = [0] * (max(a) + 1)
    kinds = 0  # how many crops have cnt >= 1, the different crops of the window
    best = n + 1  # n + 1 means "no window found yet"
    l = 0
    for r in range(n):
        x = a[r]
        cnt[x] += 1
        if cnt[x] == 1:
            kinds += 1  # viz: new
        # While a[l..r] has at least k crops, it is a valid window: record it, then drop field l.
        while kinds >= k:
            best = min(best, r - l + 1)  # viz: record
            y = a[l]
            cnt[y] -= 1
            if cnt[y] == 0:
                kinds -= 1
            l += 1
    sys.stdout.write(f"{best if best <= n else -1}\n")


main()
