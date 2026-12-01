import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    s = list(data[1].decode())   # the boat name, 1 letter per cell
    # The letters that already sit at the start of the final mirror name are the longest mirror prefix s[0..p-1].
    # Try the prefix lengths from n down; the first prefix that is a mirror is the longest.
    p = 1
    for L in range(n, 0, -1):
        mirror = s[:L] == s[:L][::-1]   # viz: check
        if mirror:
            p = L
            break
    front = s[p:][::-1]          # the letters after the mirror prefix, reversed, go in front
    sys.stdout.write(f"{n - p}\n{''.join(front + s)}\n")


main()
