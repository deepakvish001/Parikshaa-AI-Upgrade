import json
import sys


def biggest(limit, fits):
    low, high = 0, limit
    while low < high:
        mid = (low + high + 1) // 2
        if fits(mid):
            low = mid
        else:
            high = mid - 1
    return low


def hcf(a, b):
    while b:
        a, b = b, a % b
    return a


pascal = [[1]]
for n in range(1, 201):
    old = pascal[-1]
    pascal.append([1] + [old[i - 1] + old[i] for i in range(1, n)] + [1])


def ways(n, k):
    return pascal[n][k] if 0 <= k <= n else 0


rows = sys.stdin.read().split("\n")
for i in range(1, int(rows[0]) + 1):
    q = json.loads(rows[i])
    if q["op"] == "yard":
        n = q["tiles"]
        s = biggest(n, lambda m: m * m <= n)
        print('{"left":%d,"op":"yard","side":%d}' % (n - s * s, s))
    elif q["op"] == "stack":
        n = q["bags"]
        s = biggest(n, lambda m: m * (m + 1) <= 2 * n)
        print('{"left":%d,"op":"stack","rows":%d}' % (n - s * (s + 1) // 2, s))
    elif q["op"] == "floor":
        x, y = q["length"], q["width"]
        g = hcf(x, y)
        print('{"op":"floor","side":%d,"tiles":%d}' % (g, x * y // (g * g)))
    else:
        a, b, k = q["guards"], q["porters"], q["size"]
        total = ways(a + b, k)
        if total == 0:
            print('{"chance":null,"op":"team"}')
            continue
        good = 0
        for g in range(a + 1):
            if g >= q["need"]:
                good += ways(a, g) * ways(b, k - g)
        h = hcf(good, total)
        print('{"chance":"%d/%d","op":"team"}' % (good // h, total // h))
