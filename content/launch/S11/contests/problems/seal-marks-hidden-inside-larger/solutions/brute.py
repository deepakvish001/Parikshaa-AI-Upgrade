import sys


def main():
    data = sys.stdin.read().split()
    s, n = data[0], int(data[1])
    words = data[2:2 + n]
    circles = []
    for k, w in enumerate(words):
        for i in range(len(s) - len(w) + 1):
            if s[i:i + len(w)] == w:
                circles.append((i, i + len(w), k))
    left = [0] * n
    for a, b, k in circles:
        hidden = any((c, d) != (a, b) and c <= a and b <= d for c, d, _ in circles)
        if not hidden:
            left[k] += 1
    print(*left)


main()
