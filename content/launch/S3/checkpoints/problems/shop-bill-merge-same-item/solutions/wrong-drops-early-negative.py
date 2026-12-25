import sys


def clean_bill(n, names, qty):
    total = {}
    for i in range(n):
        key = names[i].lower()
        total[key] = total.get(key, 0) + qty[i]  # viz: add
        if total[key] <= 0:
            del total[key]
    return [(name, q) for name, q in total.items() if q > 0]


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    names = data[1:1 + 2 * n:2]
    qty = [int(x) for x in data[2:2 + 2 * n:2]]
    rows = clean_bill(n, names, qty)
    print(len(rows))
    for name, total in rows:
        print(name, total)


main()
