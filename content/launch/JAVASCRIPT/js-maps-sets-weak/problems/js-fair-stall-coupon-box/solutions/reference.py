import sys


def main():
    it = iter(sys.stdin.read().split())
    made = 0
    coupons = {}
    out = []
    for _ in range(int(next(it))):
        op = next(it)
        if op == "new":
            next(it)
            made += 1
        elif op == "copy":
            next(it)
            made += 1
        else:
            i = int(next(it))
            if op == "rename":
                next(it)
            else:
                if op == "give":
                    coupons[i] = coupons.get(i, 0) + int(next(it))
                out.append(coupons.get(i, 0))
    out.append(len(coupons))
    print("\n".join(map(str, out)))


main()
