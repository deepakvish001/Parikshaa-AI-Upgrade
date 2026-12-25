import sys


def min_presses(n, bulbs):
    # bulbs is a string of '0' and '1'. Return the fewest presses, or -1.
    odd = 0
    presses = 0
    for i, ch in enumerate(bulbs):
        if ch == "1":
            odd ^= 1
        presses += odd  # viz: walk
    return -1 if odd or n % 2 else presses


def main():
    data = sys.stdin.read().split()
    print(min_presses(int(data[0]), data[1]))


main()
