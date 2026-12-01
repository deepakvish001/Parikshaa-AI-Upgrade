import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    cnt = {}  # licence number -> how many times it is in the window; only counts >= 1 are kept
    good = 0
    for i in range(n):
        x = a[i]
        cnt[x] = cnt.get(x, 0) + 1
        if i >= k:
            # The window is now i - k + 1 .. i, so a[i - k] goes out.
            y = a[i - k]
            cnt[y] -= 1
            if cnt[y] == 0:
                del cnt[y]  # viz: erase
        if i >= k - 1:
            ok = len(cnt) == k  # viz: check
            if ok:
                good += 1  # viz: good
    sys.stdout.write(f"{good}\n")


main()
