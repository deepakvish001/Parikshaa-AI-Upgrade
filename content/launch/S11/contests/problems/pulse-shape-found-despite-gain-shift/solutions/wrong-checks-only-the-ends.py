import sys


def multiply(a, b):
    # exact product of two polynomials with small non negative coefficients
    context = decimal.Context(prec=decimal.MAX_PREC, Emax=decimal.MAX_EMAX)
    x = decimal.Decimal("".join(["%012d" % v for v in reversed(a)]))
    y = decimal.Decimal("".join(["%012d" % v for v in reversed(b)]))
    size = len(a) + len(b) - 1
    digits = format(context.multiply(x, y), "f").zfill(12 * size)
    end = len(digits)
    return [int(digits[end - 12 * (k + 1):end - 12 * k]) for k in range(size)]


def find_pulse(s, t):
    # return the list of starts (counted from 1) at which the pulse appears
    m = len(t)
    weight = [1 if v else 0 for v in t]
    squares = multiply(weight[::-1], [v * v for v in s])
    crossed = multiply(t[::-1], s)
    plain = multiply(weight[::-1], s)
    known = sum(weight)
    first = weight.index(1)
    pulse_sum = sum(t)
    pulse_squares = sum(v * v for v in t)
    starts = []
    for d in range(len(s) - m + 1):
        c = s[d + first] - t[first]
        k = m - 1 + d
        total = squares[k] - 2 * crossed[k] - 2 * c * plain[k] + pulse_squares + 2 * c * pulse_sum + known * c * c  # viz: check
        last = m - 1 - weight[::-1].index(1)
        if s[d + last] - t[last] == c:
            starts.append(d + 1)
    return starts


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    s = list(map(int, data[2:2 + n]))
    t = list(map(int, data[2 + n:2 + n + m]))
    starts = find_pulse(s, t)
    print(len(starts))
    if starts:
        print(*starts)


import decimal

main()
