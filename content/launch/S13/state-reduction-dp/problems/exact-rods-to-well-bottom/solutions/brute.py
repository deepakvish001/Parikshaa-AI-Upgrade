import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, k, t = data[:3]
    rods = list(zip(data[3::2], data[4::2]))
    now = {0: 0}
    for _ in range(k):
        after = {}
        for length, paid in now.items():
            for a, p in rods:
                if length + a <= t and paid + p < after.get(length + a, 1 << 60):
                    after[length + a] = paid + p
        now = after
    print(now.get(t, -1))


main()
