import sys


def remove_low(stock, limit):
    gone = []
    for name in stock:
        if stock[name] < limit:
            gone.append(name)
            del stock[name]
    return sorted(gone)


def split_big(stock, size):
    for name, count in list(stock.items()):
        if count > size:
            extra = count - size
            stock[name] -= extra
            stock[name + "+"] = stock.get(name + "+", 0) + extra


def main():
    lines = sys.stdin.read().split("\n")
    n, q = map(int, lines[0].split())
    stock = {}
    for line in lines[1:n + 1]:
        name, count = line.split()
        stock[name] = int(count)
    for line in lines[n + 1:n + q + 1]:
        p = line.split()
        if p[0] == "add":
            stock[p[1]] = stock.get(p[1], 0) + int(p[2])
        elif p[0] == "low":
            gone = remove_low(stock, int(p[1]))
            print(" ".join(gone) if gone else "-")
        else:
            split_big(stock, int(p[1]))
            print(len(stock))
    for name in sorted(stock):
        print(name, stock[name])
    if not stock:
        print("empty")


main()
