import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    out = []
    swaps = 0
    # Pass i + 1 (0-based i) puts the smallest of a[i..n-1] at index i. Printed positions are 1-based.
    for i in range(n - 1):
        j = i
        for k in range(i + 1, n):
            if a[k] < a[j]:  # strictly smaller: on equal values the first minimum stays
                j = k
        if j == i:
            continue  # viz: skip
        a[i], a[j] = a[j], a[i]
        swaps += 1
        out.append(f"{i + 1} {j + 1}")  # viz: swap
    out.append(str(swaps))
    sys.stdout.write("\n".join(out) + "\n")


main()
