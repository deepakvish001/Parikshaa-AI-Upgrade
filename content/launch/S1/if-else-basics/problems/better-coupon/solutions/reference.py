import sys


def main():
    data = sys.stdin.read().split()
    p, x, y = int(data[0]), int(data[1]), int(data[2])   # viz: read
    price_a = p - x                       # viz: price-a
    price_b = p - p * y // 100            # viz: price-b
    if price_b < price_a:
        print("B")
        print(price_b)
    else:
        print("A")                        # viz: pick
        print(price_a)                    # viz: print


main()
