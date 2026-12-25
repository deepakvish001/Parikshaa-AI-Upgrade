import sys


def main():
    rows = sys.stdin.read().split("\n")
    m, q = map(int, rows[0].split())
    stock = {}
    for r in rows[1:m + 1]:
        name, count = r.split()
        stock[name] = int(count)
    for r in rows[m + 1:m + 1 + q]:
        parts = r.split()
        items = parts[2:]
        held = []
        message = None
        for x in items:
            if stock[x] == 0:
                print("no", x)
                message = "out of " + x
                break
            stock[x] -= 1
            held.append(x)
            print("held", x)
        if message is None:
            if parts[0] == "1":
                print("declined")
                message = "card declined"
            else:
                print("paid", len(items))
        if message is None:
            print("result: ok")
            continue
        for x in reversed(held):
            stock[x] += 1
            print("released", x)
        print("result: failed: " + message)
    print(" ".join(["stock:"] + [str(v) for v in stock.values()]))


main()
