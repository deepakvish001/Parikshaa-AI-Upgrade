import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, S = int(data[0]), int(data[1])
    c = [int(x) for x in data[2:2 + n]]
    # The window is days l..r (0-based). total is what those days cost together.
    best = 0
    total = 0
    l = 0
    for r in range(n):
        total += c[r]  # grow: day r joins on the right
        while total > S:  # shrink: while the window is over budget, the leftmost day leaves
            total -= c[l]
            l += 1  # viz: shrink
        # Now total <= S (or the window is empty), so l..r is a valid stretch.
        if r - l + 1 > best:
            best = r - l + 1  # viz: better
    sys.stdout.write(f"{best}\n")


main()
