import sys


def best_product(a):
    # hi1 >= hi2 are the two largest values so far, lo1 <= lo2 the two smallest.
    hi1, hi2 = max(a[0], a[1]), min(a[0], a[1])
    lo1, lo2 = hi2, hi1                            # viz: init
    for x in a[2:]:
        if x > hi1:
            hi1, hi2 = x, hi1                      # viz: top
        elif x > hi2:
            hi2 = x                                # viz: top2
        if x < lo1:
            lo1, lo2 = x, lo1                      # viz: low
        elif x < lo2:
            lo2 = x                                # viz: low2
    return max(hi1 * hi2, lo1 * lo2)               # viz: answer


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = list(map(int, data[1:1 + n]))
    sys.stdout.write(str(best_product(a)) + "\n")


main()
