import sys


def can_pack(order, in_stock):
    return len(order) > 0 and all(in_stock(code) for code in dict.fromkeys(order))


def needs_bag(order, is_loose):
    return any(is_loose(code) for code in order)


def main():
    lines = sys.stdin.read().split("\n")
    q = int(lines[0].split()[1])
    stock = lines[1].split()
    loose = lines[2].split()
    calls = [0]

    def in_stock(code):
        calls[0] += 1
        return stock[code - 1] == "1"

    def is_loose(code):
        calls[0] += 1
        return loose[code - 1] == "1"

    out = []
    for i in range(3, 3 + q):
        order = [int(x) for x in lines[i].split()[1:]]
        copy = order[:]
        calls[0] = 0
        ok = can_pack(order, in_stock)
        first = calls[0]
        calls[0] = 0
        bag = needs_bag(order, is_loose)
        if order != copy:
            out.append("order was changed")
            continue
        out.append(f"{'YES' if ok else 'NO'} {first} {'YES' if bag else 'NO'} {calls[0]}")
    print("\n".join(out))


main()
