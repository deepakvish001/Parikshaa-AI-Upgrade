import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    a = list(map(int, data[2:2 + n]))
    # After n moves everyone is back in place, so only k mod n moves matter.
    r = k % n                          # viz: shift
    for j in range(n):
        out.append(a[(r + j) % n])     # viz: place
    sys.stdout.write(" ".join(map(str, out)) + "\n")


main()
