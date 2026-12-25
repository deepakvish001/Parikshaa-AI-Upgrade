import sys


def count_orders(n, m, w, lo, hi):
    # Return how many weights in 1..m one order can have.
    mask = (1 << (m + 1)) - 1
    can = 1
    for x, a, b in zip(w, lo, hi):
        a = min(1, a)
        if a * x > m:
            continue
        add = (can << (a * x)) & mask
        left, step = min(b, m // x) - a, 1
        while left > 0:
            take = min(step, left)
            add |= (add << (take * x)) & mask
            left -= take
            step *= 2
        can |= add  # viz: kind
    return bin(can).count("1") - 1


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, m = data[0], data[1]
    print(count_orders(n, m, data[2::3], data[3::3], data[4::3]))


main()
