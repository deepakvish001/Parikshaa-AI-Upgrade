import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    v = [int(x) for x in data[1:1 + n]]
    # (a) Pick: any rounds, at least 1. Take every positive score; if there is none, the best
    # single round. (b) Block: rounds in a row, at least 1. Kadane: start fresh or extend.
    pos_sum = max(v[0], 0)
    top = v[0]
    cur = v[0]  # best total of a block that ends at the current round
    best = v[0]  # viz: first
    for i in range(1, n):
        x = v[i]
        if x > 0:
            pos_sum += x
        top = max(top, x)
        cur = max(x, cur + x)  # start fresh at round i, or extend the block that ends at i - 1
        best = max(best, cur)  # viz: round
    pick = pos_sum if top > 0 else top
    sys.stdout.write(f"{pick} {best}\n")


main()
