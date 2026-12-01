import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, d = int(data[0]), int(data[1])
    x = sorted(int(v) for v in data[2:2 + n])
    h = n // 2
    # i walks the left half x[0..h-1] (the next unpaired small stall),
    # j walks the right half x[n-h..n-1]; each right stall either takes stall i or is skipped
    i = 0
    skipped = 0
    for j in range(n - h, n):
        if i < h and x[j] - x[i] >= d:
            i += 1   # viz: pair
        else:
            skipped += 1   # viz: skip
    print(i)


main()
