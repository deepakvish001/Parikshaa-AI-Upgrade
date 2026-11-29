import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    prices = [int(x) for x in data[2:2 + n]]
    # Sort once, from cheap to dear. After that the k-th cheapest sits at index k - 1.
    prices.sort()   # viz: sort
    for i in range(q):
        k = int(data[2 + n + i])
        out.append(prices[k - 1])   # viz: answer
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
