import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    # w = the slot where the next box must stand; r = the slot we are reading.
    # Every slot from w to r - 1 is empty, so a[w] is 0 whenever w < r.
    w = 0
    lifted = 0
    for r in range(n):
        if a[r] != 0:
            if r != w:
                a[w], a[r] = a[r], a[w]
                lifted += 1  # viz: lift
            w += 1  # viz: keep
    sys.stdout.write(" ".join(map(str, a)) + "\n" + str(lifted) + "\n")


main()
