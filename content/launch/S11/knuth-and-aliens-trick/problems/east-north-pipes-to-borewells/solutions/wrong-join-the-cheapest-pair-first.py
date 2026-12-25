import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    x = [int(v) for v in data[1::2]]
    y = [int(v) for v in data[2::2]]
    blocks = [(i, i) for i in range(n)]
    total = x[0] + y[n - 1]
    while len(blocks) > 1:
        price, at = min(
            (x[blocks[t + 1][0]] - x[blocks[t][0]] + y[blocks[t][1]] - y[blocks[t + 1][1]], t)
            for t in range(len(blocks) - 1)
        )
        total += price
        blocks[at : at + 2] = [(blocks[at][0], blocks[at + 1][1])]
    print(total)


main()
