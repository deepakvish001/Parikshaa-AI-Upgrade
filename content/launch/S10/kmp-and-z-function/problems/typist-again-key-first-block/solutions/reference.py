import sys


def fewest_presses(s, c):
    # Return (least time, block length); block length 0 means the button is not used.
    n = len(s)
    z = [0] * n
    left = right = 0
    for i in range(1, n):
        k = min(right - i, z[i - left]) if i < right else 0
        while i + k < n and s[k] == s[i + k]:
            k += 1
        z[i] = k
        if i + k > right:
            left, right = i, i + k
    saved = block = 0
    for size in range(1, n):
        copies = z[size] // size
        gain = (size - c) * copies  # viz: try
        if gain > saved:
            saved, block = gain, size
    return n - saved, block


def main():
    data = sys.stdin.read().split()
    c, s = int(data[1]), data[2]
    print(*fewest_presses(s, c))


main()
