import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    total = sum(a)
    # Flipping block l..r with sum s changes the total by -2 * s, so flip the block with the
    # smallest sum. cur = smallest sum of a block ending at i, worst = smallest so far.
    cur = a[0]
    worst = a[0]
    for i in range(1, n):
        cur = min(a[i], cur + a[i])
        worst = min(worst, cur)   # viz: scan
    # Flipping is optional: only flip when it helps.
    ans = total - 2 * worst if worst < 0 else total   # viz: answer
    print(ans)


main()
