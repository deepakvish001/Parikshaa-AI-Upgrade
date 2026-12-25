import sys
from bisect import bisect_right


def main():
    data = sys.stdin.read().split()
    pos = 1
    for _ in range(int(data[0])):
        u, e, w = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
        pos += 3
        city = {}
        for i in range(u):
            city[data[pos]] = data[pos + 1]
            pos += 2
        acts = {name: {"view": [], "cart": [], "pay": []} for name in city}
        for i in range(e):
            acts[data[pos]][data[pos + 2]].append(int(data[pos + 1]))
            pos += 3
        total = {c: [0, 0, 0] for c in city.values()}
        for name in city:
            views, carts, pays = (sorted(acts[name][s]) for s in ("view", "cart", "pay"))
            got_cart = got_pay = False
            for v in views:
                i = bisect_right(carts, v)
                if i == len(carts) or carts[i] - v > w:
                    continue
                got_cart = True
                j = bisect_right(pays, carts[i])
                if j < len(pays) and pays[j] - v <= w:
                    got_pay = True
            row = total[city[name]]
            row[0] += bool(views)
            row[1] += got_cart
            row[2] += got_pay
        for c in sorted(total):
            a, b, p = total[c]
            print(c, a, b, p, "%.4f" % (p / a) if a else "NaN")


main()
