import sys


def sent_by(t, k, gates):
    total = 0
    for a, c, r in gates:
        cycle = c * a + r
        full = t // cycle
        total += full * c + (c if t - full * cycle >= c * a else 0)
        if total >= k:
            break
    return total


def earliest_time(k, gates):
    a, c, r = gates[0]
    low, high = 0, k * a + (k - 1) // c * r
    while high - low > 1:
        mid = (low + high) // 2
        got = sent_by(mid, k, gates)  # viz: try
        if got >= k:
            high = mid
        else:
            low = mid
    return high


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    values = [int(x) for x in data[2:2 + 3 * n]]
    gates = list(zip(values[0::3], values[1::3], values[2::3]))
    print(earliest_time(k, gates))


main()
