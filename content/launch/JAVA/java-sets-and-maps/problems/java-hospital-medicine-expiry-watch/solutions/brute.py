import sys

def main():
    it = iter(sys.stdin.read().split())
    q = int(next(it))
    stock = {}
    watches = []
    for _ in range(q):
        op = next(it)
        if op == "add":
            d = int(next(it))
            stock[d] = stock.get(d, 0) + int(next(it))
        elif op == "discard":
            t = int(next(it))
            old = [d for d in stock if d < t]
            print(sum(stock.pop(d) for d in old))
        elif op == "watch":
            watches.append(int(next(it)))
        else:
            w = watches[int(next(it)) - 1]
            later = [d for d in stock if d >= w]
            if later:
                print(min(later), stock[min(later)])
            else:
                print("none")

main()
