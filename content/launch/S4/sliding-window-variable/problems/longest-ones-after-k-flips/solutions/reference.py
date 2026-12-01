import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    s = list(data[2].decode())
    # The window is days l..r (0-based). zeros counts the absent days inside it; each one needs
    # 1 change, so the window is fine while zeros <= k.
    best = 0
    zeros = 0
    l = 0
    for r in range(n):
        if s[r] == "0":
            zeros += 1  # grow: day r joins on the right
        while zeros > k:  # too many absent days: the leftmost day leaves
            if s[l] == "0":
                zeros -= 1
            l += 1  # viz: shrink
        if r - l + 1 > best:
            best = r - l + 1  # viz: better
    sys.stdout.write(f"{best}\n")


main()
