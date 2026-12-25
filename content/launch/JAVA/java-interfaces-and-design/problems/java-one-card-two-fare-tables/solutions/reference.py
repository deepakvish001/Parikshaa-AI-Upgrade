import sys


def main():
    data = iter(sys.stdin.read().split())
    mb, mk, bb, bk, q = [int(next(data)) for _ in range(5)]
    spent = 0
    out = ["METRO+BUS"]
    for _ in range(q):
        kind = next(data)
        if kind == "2":
            out.append(str(spent))
            continue
        km = int(next(data))
        m = mb + mk * km
        b = bb + bk * km
        low = min(m, b)
        if kind == "1":
            spent += low
        else:
            name = "METRO" if m == low else "BUS"
            out.append(f"{name} {low} {low}")
    print("\n".join(out))


main()
