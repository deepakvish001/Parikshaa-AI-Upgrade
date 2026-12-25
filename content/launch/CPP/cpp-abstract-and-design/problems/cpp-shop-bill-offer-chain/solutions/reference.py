import sys


def main():
    rows = sys.stdin.read().split("\n")
    n, q = map(int, rows[0].split())
    price = dict(enumerate(map(int, rows[1].split()), 1))
    rules = {}
    made = 0
    for row in rows[2:2 + q]:
        op, *rest = row.split()
        v = [int(x) for x in rest]
        if op in ("free", "pct", "flat"):
            made += 1
            rules[made] = [op, v, 0]
            print(made)
        elif op == "drop":
            print("ok" if rules.pop(v[0], None) else "no")
        elif op == "used":
            print(rules[v[0]][2] if v[0] in rules else -1)
        else:
            qty = {}
            for j in range(v[0]):
                item = v[1 + 2 * j]
                qty[item] = qty.get(item, 0) + v[2 + 2 * j]
            due = sum(price[i] * c for i, c in qty.items())
            for key in sorted(rules):
                kind, a, _ = rules[key]
                if kind == "free":
                    cut = price[a[0]] * (qty.get(a[0], 0) // a[1])
                elif kind == "pct":
                    cut = due * a[0] // 100
                else:
                    cut = a[1] if due >= a[0] else 0
                cut = min(cut, due)
                if cut > 0:
                    rules[key][2] += 1
                due -= cut
            print(due)


main()
