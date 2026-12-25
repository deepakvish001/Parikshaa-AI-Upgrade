import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    pos = 1
    have = 0
    for _ in range(data[0]):
        kind = data[pos]
        if kind == 1:
            x = data[pos + 1]
            pos += 2
            if x <= 0:
                print("refused")
            else:
                have += x
                print("balance", have)
        else:
            k = data[pos + 1]
            prices = data[pos + 2:pos + 2 + k]
            pos += 2 + k
            total = sum(prices)
            if total <= have:
                have -= total
                print("balance", have)
                continue
            running = 0
            for i, price in enumerate(prices):
                running += price
                if running > have:
                    print(f"short {total - have} at {i + 1} balance {have}")
                    break


main()
