import sys
from decimal import MAX_EMAX, MAX_PREC, MIN_EMIN, ROUND_FLOOR, Decimal, getcontext

getcontext().prec = MAX_PREC
getcontext().Emax = MAX_EMAX
getcontext().Emin = MIN_EMIN


def multiply(a, b):
    # a and b are strings of digits; return their product as a string.
    # Decimal keeps long numbers in base ten, so cutting and shifting them is cheap.
    longest = max(len(a), len(b))
    limit = max(2, longest // 64)
    done = []

    def solve(x, y, size):
        if size <= limit:
            done.append(x * y)  # viz: small
            return
        half = size // 2
        x_high = x.scaleb(-half).to_integral_value(rounding=ROUND_FLOOR)
        y_high = y.scaleb(-half).to_integral_value(rounding=ROUND_FLOOR)
        x_low = x - x_high.scaleb(half)
        y_low = y - y_high.scaleb(half)
        solve(x_high, y_high, size - half)
        solve(x_low, y_low, half)
        x_sum = x_high + x_low
        y_sum = y_high + y_low
        solve(x_sum, y_sum, max(x_sum.adjusted(), y_sum.adjusted()) + 1)
        both = done.pop()
        low = done.pop()
        high = done.pop()
        middle = both - high - low
        done.append(high.scaleb(2 * half) + middle.scaleb(half) + low)  # viz: join

    solve(Decimal(a), Decimal(b), longest)
    return format(done[0].quantize(Decimal(1)), "f").lstrip("0")


def main():
    a, b = sys.stdin.read().split()
    print(multiply(a, b))


main()
