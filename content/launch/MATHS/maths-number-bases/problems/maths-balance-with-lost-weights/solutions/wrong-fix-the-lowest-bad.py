import sys


def next_weights(lost, w):
    # lost has the lost exponents, w the parcel weights. Return the answers in order.
    broken = [False] * 36
    for e in lost:
        broken[e] = True
    res = []
    for x in w:
        d = [0] * 36
        v, j = x, 0
        while v > 0:
            r = v % 3
            if r == 2:
                r = -1
            d[j] = r  # viz: digit
            v = (v - r) // 3
            j += 1
        top = -1
        for k in range(31):
            if broken[k] and d[k] != 0 and top < 0:
                top = k
        if top >= 0:
            if d[top] == -1:
                p = top
                d[p] = 0
            else:
                p = top + 1
                while broken[p] or d[p] == 1:
                    p += 1
                d[p] += 1
            for k in range(p):
                d[k] = 0 if broken[k] else -1
            x, power = 0, 1
            for k in range(36):
                x += d[k] * power
                power *= 3
        res.append(x)  # viz: answer
    return res


def main():
    data = list(map(int, sys.stdin.read().split()))
    m, t = data[0], data[1]
    print("\n".join(map(str, next_weights(data[2:2 + m], data[2 + m:2 + m + t]))))


main()
