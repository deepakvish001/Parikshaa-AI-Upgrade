import sys


def seating_plans(w):
    # w[i] is the wing of the student at place i. Return the number of plans modulo 1000000007.
    mod = 1000000007
    n = len(w)
    before = [0] * (n + 2)  # before[k] = plans[0] + ... + plans[k - 1]
    before[1] = 1
    seen = {}
    left = 0
    plans = 1
    for i in range(1, n + 1):
        wing = w[i - 1]
        left = max(left, seen.get(wing, 0))
        seen[wing] = i
        plans = (before[i - 1] - before[left]) % mod if i - 2 >= left else 0  # viz: seat
        before[i + 1] = (before[i] + plans) % mod
    return plans


def main():
    data = sys.stdin.read().split()
    w = [int(x) for x in data[1:]]
    print(seating_plans(w))


main()
