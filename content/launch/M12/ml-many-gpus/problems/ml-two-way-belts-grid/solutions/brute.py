import sys


def join(p, z, v, h, add):
    return (p - 1) * (h + z / p * (1 / v + add))


def hand_out(p, z, v, h):
    return (p - 1) * (h + z / p / v)


def day(x, a, b, V, rv, cv, rh, ch, add):
    rows_first = [0, 0, 0]
    if x > 0:
        z = x * V
        rows_first = [join(b, z, rv, rh, add), join(a, z / b, cv, ch, add) + hand_out(a, z / b, cv, ch), hand_out(b, z, rv, rh)]
    columns_first = [0, 0, 0]
    if x < 1:
        z = (1 - x) * V
        columns_first = [join(a, z, cv, ch, add), join(b, z / a, rv, rh, add) + hand_out(b, z / a, rv, rh), hand_out(a, z, cv, ch)]
    return sum(max(p, q) for p, q in zip(rows_first, columns_first))


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        a, b, q = [int(x) for x in data[at:at + 3]]
        belts = [float(x) for x in data[at + 3:at + 8]]
        at += 8
        for V in [float(x) for x in data[at:at + q]]:
            low, high = 0.0, 1.0
            for _ in range(90):
                one = low + (high - low) / 3
                two = high - (high - low) / 3
                if day(one, a, b, V, *belts) <= day(two, a, b, V, *belts):
                    high = two
                else:
                    low = one
            tries = [(day(x, a, b, V, *belts), x) for x in (0.0, (low + high) / 2, 1.0)]
            least = min(tries)[0]
            time, x = min((p for p in tries if p[0] <= least * (1 + 1e-9)), key=lambda p: p[1])
            print("%.9f %.9f" % (x, time))
        at += q


main()
