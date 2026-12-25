import sys


def can_swallow_all(m, n, drops):
    # m is the weight of the drop, drops holds the n other weights. Return True or False.
    drops = sorted(drops)
    weight = m
    for i in range(n):
        if drops[i] > weight:
            return False
        weight += drops[i]  # viz: grow
    return True


def main():
    data = sys.stdin.read().split()
    m, n = int(data[0]), int(data[1])
    drops = [int(x) for x in data[2:2 + n]]
    print("YES" if can_swallow_all(m, n, drops) else "NO")


main()
