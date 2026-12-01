import sys


def at_most(a, lim):
    # Blocks with at most lim different ids, counted by the entry where the block ends.
    cnt = {}   # id -> how many times it is in the window a[left..right]; an id at 0 is deleted
    left = 0
    total = 0
    for right in range(len(a)):
        x = a[right]
        cnt[x] = cnt.get(x, 0) + 1
        while len(cnt) > lim:
            y = a[left]
            cnt[y] -= 1
            if cnt[y] == 0:
                del cnt[y]
            left += 1
        total += right - left + 1   # viz: add
    return total


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    ans = at_most(a, k) - at_most(a, k - 1)
    print(ans)


main()
