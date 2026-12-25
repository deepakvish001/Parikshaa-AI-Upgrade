import sys


def money(p):
    return "%d.%02d" % (p // 100, p % 100)


def main():
    data = sys.stdin.read().split()
    pos = 1
    for _ in range(int(data[0])):
        n = int(data[pos])
        pos += 1
        print("item,qty,price,amount")
        q_sum = a_sum = 0
        for _ in range(n):
            item, q, price = data[pos], int(data[pos + 1]), int(data[pos + 2].replace(".", ""))
            pos += 3
            q_sum += q
            a_sum += q * price
            print(",".join([item, str(q), money(price), money(q * price)]))
        print("TOTAL,%d,,%s" % (q_sum, money(a_sum)))


main()
