import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    price = {data[2 + 2 * i]: int(data[3 + 2 * i]) for i in range(n)}
    pos = 2 + 2 * n
    for _ in range(q):
        k = int(data[pos])
        items = data[pos + 1:pos + 1 + k]
        pos += 1 + k
        if all(x in price for x in items):
            print("total", sum(price[x] for x in items))
        else:
            print("no bill")


main()
