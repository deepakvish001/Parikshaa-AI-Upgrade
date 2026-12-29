def show(items):
    return " ".join(f"{n}:{items[n]}" for n in sorted(items)) or "-"


def up(x):
    if any(p + x > 1000 for p in prices.values()):
        return "no"
    for n in prices:
        prices[n] += x
    return "yes"


def put(n, p):
    old = prices.get(n, -1)
    prices[n] = p
    return old


prices, kept = {}, {}
for _ in range(int(input())):
    op, *a = input().split()
    if op == "put":
        print(put(a[0], int(a[1])))
    elif op == "price":
        print(prices.get(a[0], -1))
    elif op == "or":
        print(prices.setdefault(a[0], int(a[1])))
    elif op == "under":
        print(" ".join(n for n in sorted(prices) if prices[n] <= int(a[0])) or "-")
    elif op == "up":
        print(up(int(a[0])))
    elif op == "snap":
        kept = dict(prices)
    elif op == "old":
        print(show(kept))
    elif op == "wipe":
        print(len(prices))
    elif op == "break":
        print("broken" if prices else "yes")
    elif op == "together":
        print("together" if prices else "empty")
    elif op == "mid":
        print("whole", up(int(a[0])))
    elif op == "clash":
        print(up(1), put(a[0], int(a[1])))
    else:
        seen = show(prices)
        print(seen, put(a[0], int(a[1])))
