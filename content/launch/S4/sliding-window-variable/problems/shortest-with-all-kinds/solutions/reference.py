import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    k = len(set(a))  # how many different sweets the whole row sells
    cnt = {}  # sweet -> how many stalls of the block sell it; only counts >= 1 are kept
    best_len = n + 1
    best_l = 0
    l = 0
    for r in range(n):
        x = a[r]
        cnt[x] = cnt.get(x, 0) + 1
        # While the block a[l..r] has all k sweets, record it and drop its first stall.
        while len(cnt) == k:
            if r - l + 1 < best_len:
                best_len = r - l + 1
                best_l = l  # viz: better
            y = a[l]
            cnt[y] -= 1
            if cnt[y] == 0:
                del cnt[y]  # viz: lost
            l += 1
    sys.stdout.write(f"{best_l + 1} {best_l + best_len}\n")


main()
