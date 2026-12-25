import sys


def main():
    data = sys.stdin.read().split("\n")
    made = []
    seen = set()
    total = 0
    out = []
    for line in data[1:1 + int(data[0])]:
        p = line.split()
        if p[0] == "3":
            out.append("Sale[item=%s, qty=%d, price=%d]" % made[int(p[1]) - 1])
            continue
        if p[0] == "1":
            item, qty, price = p[1], int(p[2]), int(p[3])
        else:
            item, _, price = made[int(p[1]) - 1]
            qty = int(p[2])
        if not item.isalpha():
            out.append("bad item")
        elif qty < 1 or qty > 100:
            out.append("bad qty")
        elif price < 1 or price > 100000:
            out.append("bad price")
        else:
            sale = (item.lower(), qty, price)
            made.append(sale)
            seen.add(sale)
            total += qty * price
            out.append("ok %d %d" % (total, len(seen)))
    print("\n".join(out))


main()
