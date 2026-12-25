import sys


def use(node, price, rate):
    kind = node[0]
    if kind == "flat":
        return max(0, price - node[1])
    if kind == "frozen":
        return price - price * node[1] // 100
    if kind == "live":
        return price - price * rate // 100
    if kind == "chain":
        return use(node[2], use(node[1], price, rate), rate)
    if node[1] == 0:
        return price
    node[1] -= 1
    return use(node[2], price, rate)


def clone(node):
    if node[0] == "chain":
        return ["chain", clone(node[1]), clone(node[2])]
    if node[0] == "first":
        return ["first", node[1], clone(node[2])]
    return node


def main():
    data = sys.stdin.read().split("\n")
    rate = 0
    offers = [None]
    for line in data[1:int(data[0]) + 1]:
        p = line.split()
        op = p[0]
        if op == "rate":
            rate = int(p[1])
        elif op == "bill":
            print(use(offers[int(p[1])], int(p[2]), rate))
        elif op == "flat":
            offers.append(["flat", int(p[1])])
        elif op == "frozen":
            offers.append(["frozen", rate])
        elif op == "live":
            offers.append(["live"])
        elif op == "chain":
            offers.append(["chain", clone(offers[int(p[1])]), clone(offers[int(p[2])])])
        elif op == "first":
            offers.append(["first", int(p[1]), clone(offers[int(p[2])])])
        else:
            offers.append(clone(offers[int(p[1])]))


main()
