import sys


def main():
    data = sys.stdin.read().split()
    stock, q = int(data[0]), int(data[1])
    for i in range(q):
        kind, ask = int(data[2 + 2 * i]), int(data[3 + 2 * i])
        if ask <= 0:
            print(("refused" if kind == 1 else "invalid") + ": count must be positive")
        elif ask > stock:
            print(("refused" if kind == 1 else "range") + f": only {stock} left")
        elif kind == 1:
            stock -= ask
            print(f"left {stock}")
        else:
            print(f"ok {stock - ask}")


main()
