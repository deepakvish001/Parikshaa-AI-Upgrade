import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    m = 2 * n
    w = [int(x) for x in data[1:1 + m]]
    # Once sorted, the lightest parcel must share a cart with the heaviest one,
    # the second lightest with the second heaviest, and so on.
    w.sort()  # viz: sorted
    target = w[0] + w[m - 1]
    ok = True
    for i in range(n):
        s = w[i] + w[m - 1 - i]  # viz: pair
        if s != target:
            ok = False
            break
    sys.stdout.write(f"YES {target}\n" if ok else "NO\n")


main()
