import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    x = sorted(int(v) for v in data[1:1 + n])
    # Sorted positions go to slots 1, 2, ..., n in the same order: the k-th smallest
    # position is driven to slot k. No 2 tractors ever need to cross each other.
    total = 0
    for i in range(n):
        slot = i + 1
        total += abs(x[i] - slot)  # viz: pair
    sys.stdout.write(f"{total}\n")  # viz: done


main()
