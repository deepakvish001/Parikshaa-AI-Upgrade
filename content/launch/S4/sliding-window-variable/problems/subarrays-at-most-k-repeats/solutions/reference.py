import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    c = [int(x) for x in data[2:2 + n]]
    cnt = {}    # colour -> how many bangles of it are in the window c[l..r]
    l = 0
    total = 0   # neat blocks counted so far
    for r in range(n):
        x = c[r]
        cnt[x] = cnt.get(x, 0) + 1
        while cnt[x] > k:   # only the new colour can be over k: drop bangles from the left
            cnt[c[l]] -= 1
            l += 1   # viz: shrink
        total += r - l + 1   # viz: count
    sys.stdout.write(str(total) + "\n")


main()
