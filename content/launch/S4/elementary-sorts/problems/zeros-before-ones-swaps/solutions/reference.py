import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [1 if ch == 49 else 0 for ch in data[1][:n]]  # 49 is the byte of "1"
    ones = 0  # empty wagons (1s) seen so far, to the left
    swaps = 0  # Python ints never overflow; in C++ / Java this must be 64-bit
    for i in range(n):
        if a[i] == 1:
            ones += 1  # viz: one
        else:
            swaps += ones  # viz: zero
            # this 0 must pass each of those 1s once, and no swap can do 2 of these jobs at once
    sys.stdout.write(f"{swaps}\n")


main()
