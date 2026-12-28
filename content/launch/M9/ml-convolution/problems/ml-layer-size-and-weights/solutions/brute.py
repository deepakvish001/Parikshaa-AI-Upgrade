import sys


def places(n, k, s, p, d):
    cells = n + 2 * p
    count, start = 0, 0
    while start + d * (k - 1) < cells:
        count += 1
        start += s
    return count


def main():
    rows = sys.stdin.read().split("\n")
    for row in rows[1:int(rows[0]) + 1]:
        ci, co, H, W, kh, kw, sh, sw, ph, pw, dh, dw, g, bias = map(int, row.split())
        a = places(H, kh, sh, ph, dh)
        b = places(W, kw, sw, pw, dw)
        if ci % g != 0 or co % g != 0 or a == 0 or b == 0:
            print("impossible")
            continue
        total = 0
        for o in range(co):
            for i in range(ci):
                if o // (co // g) == i // (ci // g):
                    total += kh * kw
            total += bias
        print(a, b, total)


main()
