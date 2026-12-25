import sys

d = sys.stdin.read().split("\n")
n, q = map(int, d[0].split())


def make(p):
    return (p[0],) + tuple(int(x) for x in p[1:])


def cost(r, price, qty):
    full = price * qty
    if r[0] == "plain":
        return full
    if r[0] == "free":
        paid = 0
        for item in range(1, qty + 1):
            if item % r[1] != 0:
                paid += price
        return paid
    if r[0] == "off":
        return full - (full // r[1]) * r[2]
    if r[0] == "best":
        a = cost(r[1], price, qty)
        b = cost(r[2], price, qty)
        return a if a < b else b
    left = cost(r[1], price, qty) - r[2]
    return left if left > 0 else 0


rules = [make(d[1 + i].split()) for i in range(n)]
total = [0] * n
for t in d[1 + n:1 + n + q]:
    p = t.split()
    i = int(p[1]) - 1
    if p[0] in ("sell", "quote"):
        a = cost(rules[i], int(p[2]), int(p[3]))
        if p[0] == "sell":
            total[i] += a
        print(a)
    elif p[0] == "rule":
        rules[i] = make(p[2:])
    elif p[0] == "also":
        rules[i] = ("best", rules[i], make(p[2:]))
    elif p[0] == "coupon":
        rules[i] = ("coupon", rules[i], int(p[2]))
    else:
        print(total[i])
print(*total)
