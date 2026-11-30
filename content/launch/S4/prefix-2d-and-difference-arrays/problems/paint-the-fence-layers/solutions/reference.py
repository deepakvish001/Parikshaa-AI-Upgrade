import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, m, k = int(data[0]), int(data[1]), int(data[2])
    # Planks are 1-based. d has boxes 0..n + 1, because a painter with r = n writes to d[n + 1].
    d = [0] * (n + 2)
    for j in range(m):
        l, r = int(data[3 + 2 * j]), int(data[4 + 2 * j])
        d[l] += 1  # one more coat starts at plank l
        d[r + 1] -= 1  # viz: paint
    # The running sum of d is the number of coats: after adding d[i], cur is the coats on plank i.
    cur = 0
    ans = 0
    for i in range(1, n + 1):
        cur += d[i]
        if cur >= k:  # at least k coats, not exactly k
            ans += 1  # viz: enough
    sys.stdout.write(f"{ans}\n")


main()
