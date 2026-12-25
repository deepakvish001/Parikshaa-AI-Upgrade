import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, m = data[0], data[1]
    P = 10007
    price = {}
    waiting = []
    out = []
    for k in range(m):
        bill = data[2 + k * (n + 1):2 + (k + 1) * (n + 1)]
        left = [i for i in range(n) if bill[i] and i not in price]
        rest = (bill[n] - sum(bill[i] * price[i] for i in price)) % P
        if not left and rest:
            out.append(-1)
            continue
        waiting.append(bill)
        moved = True
        while moved:
            moved = False
            for b in waiting:
                left = [i for i in range(n) if b[i] and i not in price]
                if len(left) == 1:
                    i = left[0]
                    value = (b[n] - sum(b[j] * price[j] for j in price)) % P
                    price[i] = value * pow(b[i], P - 2, P) % P
                    moved = True
        out.append(len(price))
    print(*out)


main()
