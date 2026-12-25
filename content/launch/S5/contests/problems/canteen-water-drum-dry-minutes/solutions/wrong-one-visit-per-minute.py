import sys


def drum_day(C, T, n, t, v):
    # t[i] and v[i] describe visit i. Return (dry minutes, spilled litres).
    water, now = C, 0
    dry = spilled = 0
    for when, litres in sorted(dict(zip(t, v)).items()):
        gap = when - now
        dry += max(0, gap - water)  # viz: gap
        water = max(0, water - gap)
        water += litres
        spilled += max(0, water - C)
        water = min(water, C)  # viz: pour
        now = when
    dry += max(0, T - now - water)
    return dry, spilled


def main():
    data = sys.stdin.read().split()
    C, T, n = int(data[0]), int(data[1]), int(data[2])
    t = [int(x) for x in data[3::2]]
    v = [int(x) for x in data[4::2]]
    print(*drum_day(C, T, n, t, v))


main()
