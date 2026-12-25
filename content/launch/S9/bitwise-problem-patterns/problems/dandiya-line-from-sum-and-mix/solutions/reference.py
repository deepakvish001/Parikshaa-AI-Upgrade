import sys


def count_lines(n, s, x):
    # s[i] and x[i] are the sum and XOR of badges i and i+1 (0-indexed). Return the count.
    mask = (1 << 30) - 1
    prefix = fixed = value = 0
    for total, mix in zip(s, x):
        if total < mix or (total - mix) % 2:
            return 0
        both = (total - mix) // 2
        if both & mix:
            return 0
        known = mask & ~mix
        want = (both ^ prefix) & known
        if (want ^ value) & fixed & known:
            return 0
        fixed |= known
        value |= want  # viz: note
        prefix ^= mix
    return 1 << (30 - bin(fixed).count("1"))


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    s = [int(v) for v in data[1:n]]
    x = [int(v) for v in data[n:]]
    print(count_lines(n, s, x))


main()
