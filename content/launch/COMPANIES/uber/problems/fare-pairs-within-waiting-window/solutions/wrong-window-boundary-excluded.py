import sys


def count_pairs(t, f, m, w):
    # Return the number of pairs that can share a bill.
    rides = sorted(zip(t, f))
    seen = [0] * m
    left = 0
    total = 0
    for i, (minute, fare) in enumerate(rides):
        while rides[left][0] < minute - max(w - 1, 0):
            seen[rides[left][1] % m] -= 1
            left += 1
        need = (m - fare % m) % m
        total += seen[need]  # viz: match
        seen[fare % m] += 1
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, w = data[:3]
    print(count_pairs(data[3:3 + n], data[3 + n:], m, w))


main()
