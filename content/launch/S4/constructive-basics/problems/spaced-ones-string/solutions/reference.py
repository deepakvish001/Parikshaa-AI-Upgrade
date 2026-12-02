import sys


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    s = []
    j = 0
    for c in range(1, t + 1):
        n, k = int(data[2 * c - 1]), int(data[2 * c])  # viz: case
        # k scooters with a gap between each 2 need at least 2k - 1 slots.
        if k > (n + 1) // 2:
            out.append("-1")  # viz: none
            continue
        # Fill from the left: scooters in slots 1, 3, 5, ... (0-based 0, 2, 4, ...).
        s = ["0"] * n
        for j in range(k):
            s[2 * j] = "1"  # viz: place
        out.append("".join(s))
    sys.stdout.write("\n".join(out) + "\n")


main()
