import sys

def main():
    t = iter(sys.stdin.read().split())
    n, q = int(next(t)), int(next(t))
    items = []
    for _ in range(n):
        k = next(t)
        items.append([k] + [int(next(t)) for _ in range({"L": 1, "P": 4, "M": 1}[k])])

    def fee(x):
        if x[0] == "M":
            return 10 + x[1] // 50
        if x[0] == "L":
            units = 0
            while units * 20 < x[1]:
                units += 1
            return 5 * units
        w = max(x[4], x[1] * x[2] * x[3] // 5)
        units = 0
        while units * 500 < w:
            units += 1
        return 40 * units

    for _ in range(q):
        c = next(t)
        if c == "T":
            print(sum(fee(x) for x in items))
            continue
        i = int(next(t)) - 1
        if c == "F":
            print(fee(items[i]))
        elif c == "Q":
            g = int(next(t))
            y = list(items[i])
            if y[0] != "M":
                y[-1] = g
            print(fee(y))
        else:
            b = [int(next(t)) for _ in range(3)]
            if items[i][0] == "L":
                items[i] = ["P"] + b + [items[i][1]]
    print(sum(fee(x) for x in items))

main()
