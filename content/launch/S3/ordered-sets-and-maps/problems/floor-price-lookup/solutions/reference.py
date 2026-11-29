import sys
from bisect import bisect_right

out = []


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    # Python has no TreeSet. The prices never change, so a sorted list of the different
    # prices does the same job: bisect_right(prices, b) counts the prices <= b, and the
    # one just before that position is the largest price that fits.
    prices = sorted(set(int(t) for t in data[2:2 + n]))
    kinds = len(prices)                                           # viz: build
    for j in range(q):
        b = int(data[2 + n + j])
        i = bisect_right(prices, b)
        if i == 0:
            out.append("NONE")                                    # viz: none
        else:
            out.append(str(prices[i - 1]))                        # viz: found
    sys.stdout.write("\n".join(out) + "\n")


main()
