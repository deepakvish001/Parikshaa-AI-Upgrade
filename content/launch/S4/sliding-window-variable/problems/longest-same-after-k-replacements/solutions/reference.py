import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    s = data[2].decode()
    # count[c] = beads of colour c in the window s[left..right].
    # top = the largest count seen in any window so far. It never goes down: a smaller top
    # could never give a window longer than the best we already have.
    count = [0] * 26
    top = 0
    left = 0
    best = 0
    for right in range(n):
        c = ord(s[right]) - 65
        count[c] += 1
        top = max(top, count[c])
        # Repaints needed = length - top. Too many: drop the leftmost bead.
        while (right - left + 1) - top > k:
            count[ord(s[left]) - 65] -= 1
            left += 1  # viz: shrink
        if right - left + 1 > best:
            best = right - left + 1  # viz: better
    sys.stdout.write(f"{best}\n")


main()
