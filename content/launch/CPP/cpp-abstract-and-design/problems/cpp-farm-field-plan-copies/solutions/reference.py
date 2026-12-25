import sys


def main():
    rows = sys.stdin.read().split("\n")
    plans = []
    for row in rows[1:int(rows[0]) + 1]:
        op, *rest = row.split()
        v = [int(x) for x in rest]
        if op == "rect":
            plans.append([[2, v[0], v[1]]])
        elif op == "tri":
            plans.append([[1, v[0], v[1]]])
        elif op == "group":
            plans.append([])
        elif op == "copy":
            plans.append([list(p) for p in plans[v[0] - 1]])
        elif op == "add":
            g, part = plans[v[0] - 1], plans[v[1] - 1]
            if not part:
                print("empty")
            elif len(g) + len(part) > 200:
                print("full")
            else:
                g.extend([list(p) for p in part])
        elif op == "widen":
            for p in plans[v[0] - 1]:
                p[1] += v[1]
                p[2] += v[1]
        else:
            body = plans[v[0] - 1]
            print(sum(k * x * y for k, x, y in body), len(body))


main()
