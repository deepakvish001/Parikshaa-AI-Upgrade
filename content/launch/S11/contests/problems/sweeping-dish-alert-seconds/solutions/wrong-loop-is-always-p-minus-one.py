import sys


def count_alerts(p, a, b, x0, T, watched):
    # return the number of seconds t < T at which the dish is on a watched direction
    marks = set(watched)
    if a == 0:
        return (x0 in marks) + (T - 1) * (b in marks)
    if a == 1:
        if b == 0:
            return T * (x0 in marks)
        inverse = pow(b, -1, p)
        total = 0
        for y in watched:
            first = (y - x0) * inverse % p
            if first < T:
                total += (T - 1 - first) // p + 1
        return total
    fixed = b * pow((1 - a) % p, -1, p) % p
    start = (x0 - fixed) % p
    if start == 0:
        return T * (x0 in marks)
    period, rest, q = p - 1, p - 1, 2
    while rest > 1:
        if q * q > rest:
            q = rest
        if rest % q == 0:
            while rest % q == 0:
                rest //= q
            while period % q == 0 and pow(a, period // q, p) == 1:
                period //= q
        q += 1
    period = p - 1
    block = min(period, math.isqrt(period * len(watched)) + 1)
    table = {}
    power = 1
    for j in range(block):
        table[power] = j  # viz: store
        power = power * a % p
    jump = pow(power, -1, p)
    scale = pow(start, -1, p)
    jumps = (period + block - 1) // block
    total = 0
    for y in watched:
        value = (y - fixed) * scale % p
        for i in range(jumps):
            if value in table:
                first = i * block + table[value]
                if first < T:
                    total += (T - 1 - first) // period + 1  # viz: hit
                break
            value = value * jump % p
    return total


def main():
    data = sys.stdin.read().split()
    p, a, b, x0, T, k = map(int, data[:6])
    watched = [int(v) for v in data[6:6 + k]]
    print(count_alerts(p, a, b, x0, T, watched))


import math

main()
