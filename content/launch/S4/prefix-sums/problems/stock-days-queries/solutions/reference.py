import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    c = [0] + [int(x) for x in data[2:2 + n]]   # c[1..n]; c[0] is not a day
    # stock[i] = c[1] + ... + c[i], the stock at the end of day i
    # p2[i] = stock[1] + ... + stock[i], the stock-days of days 1..i
    stock = [0] * (n + 1)
    p2 = [0] * (n + 1)
    for i in range(1, n + 1):
        stock[i] = stock[i - 1] + c[i]
        p2[i] = p2[i - 1] + stock[i]   # viz: day
    out = []
    pos = 2 + n
    for _ in range(q):
        l, r = int(data[pos]), int(data[pos + 1])
        pos += 2
        ans = p2[r] - p2[l - 1]
        out.append(ans)   # viz: query
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
