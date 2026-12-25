import sys


def earliest_finish(a, b, s):
    # a[i], b[i] are the minutes Meera and Kabir need for pump i. Return the earliest end time.
    none = 10 ** 9
    meera = [none] * a[0] + [0]
    kabir = [b[0] + s]
    for i in range(1, len(a)):
        x, y = a[i], b[i]
        size = max(len(meera), len(kabir))
        old_m = meera + [none] * (size - len(meera))
        old_k = kabir + [none] * (size - len(kabir))
        stay = [none] * x + old_m + [none] * s
        come = [none] * (x + s) + old_k
        meera = [p if p < q else q for p, q in zip(stay, come)]  # viz: meera
        kabir = [p + y if p < q + s else q + y + s for p, q in zip(old_k, old_m)]  # viz: kabir
    best = none
    for row in (meera, kabir):
        for total, other in enumerate(row):
            best = min(best, max(total, other))
    return best


def main():
    data = sys.stdin.read().split()
    s = int(data[1])
    a = [int(v) for v in data[2::2]]
    b = [int(v) for v in data[3::2]]
    print(earliest_finish(a, b, s))


main()
