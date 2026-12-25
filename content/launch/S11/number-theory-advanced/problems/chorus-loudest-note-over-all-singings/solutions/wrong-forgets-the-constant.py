import sys


P = 1000000007


def loudest_total(k, c):
    # c holds the k highest allowed notes. Return the sum modulo 1000000007.
    c = sorted(c)
    prefix = [1]
    for limit in c:
        prefix.append(prefix[-1] * limit % P)
    size = k + 2
    factorial = 1
    for i in range(2, size):
        factorial = factorial * i % P
    inverse = [1] * size
    inverse[size - 1] = pow(factorial, P - 2, P)
    for i in range(size - 1, 0, -1):
        inverse[i - 1] = inverse[i] * i % P
    power = [1] * size
    rest = 0
    for e in range(1, k + 1):
        power = [v * i % P for i, v in enumerate(power)]
        value = []
        running = 0
        for i in range(e + 2):
            running = (running + power[i]) % P  # viz: sum
            value.append(running)
        j = k - e
        low = c[j - 1] - 1 if j else 0
        high = c[j] - 1
        if high <= low:
            continue

        def upto(n):
            if n <= e + 1:
                return value[n]
            d = e + 1
            after = [1] * (d + 1)
            for i in range(d, 0, -1):
                after[i - 1] = after[i] * (n - i) % P
            before = 1
            total = 0
            for i in range(d + 1):
                term = value[i] * before % P * after[i] % P * inverse[i] % P * inverse[d - i] % P
                total += -term if (d - i) & 1 else term
                before = before * (n - i) % P
            return total % P

        rest = (rest + (upto(high) - upto(low))) % P
    return (c[-1] * prefix[k] - rest * (prefix[1] if k > 1 and c[0] < c[-1] else 1)) % P


def main():
    data = sys.stdin.read().split()
    print(loudest_total(int(data[0]), [int(v) for v in data[1:]]))


main()
