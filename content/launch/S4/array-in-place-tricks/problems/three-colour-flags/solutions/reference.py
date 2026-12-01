import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    # 0-based indexes: a[0..low-1] are 0s, a[low..mid-1] are 1s, a[high+1..n-1] are 2s,
    # and a[mid..high] is not looked at yet.
    low, mid, high = 0, 0, n - 1
    swaps = 0  # only swaps that change the row: the 2 flags have different colours
    while mid <= high:
        if a[mid] == 0:
            if a[low] != a[mid]:
                a[low], a[mid] = a[mid], a[low]
                swaps += 1
            low += 1
            mid += 1  # viz: zero
        elif a[mid] == 1:
            mid += 1  # viz: one
        else:
            if a[mid] != a[high]:
                a[mid], a[high] = a[high], a[mid]
                swaps += 1
            high -= 1  # viz: two
            # mid stays: the flag that came from high has not been looked at yet
    sys.stdout.write(" ".join(map(str, a)) + "\n" + str(swaps) + "\n")


main()
