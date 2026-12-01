import sys

n = int(sys.stdin.read().split()[0])
found = 0
for a in range(2, n + 1):
    sa = 1
    d = 2
    while d * d <= a:
        if a % d == 0:
            sa += d
            if d != a // d:
                sa += a // d
        d += 1
    b = sa
    if a <= b <= n:                          # <= lets b equal a: a perfect number pairs with itself
        sb = 1
        d = 2
        while d * d <= b:
            if b % d == 0:
                sb += d
                if d != b // d:
                    sb += b // d
            d += 1
        if sb == a:
            print(a, b)
            found += 1
if found == 0:
    print("NONE")
