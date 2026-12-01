import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = [1 if ch == "1" else 0 for ch in data[1]]   # a[i] = 1 when chair i + 1 has a cousin
    g = sum(a)   # the cousins; the block they end up in has exactly g chairs
    # inside = cousins already sitting in the window of g chairs that starts at chair start + 1
    inside = 0
    for i in range(g):
        inside += a[i]
    start = 0
    best = inside   # viz: first
    for start in range(1, n):
        # the window turns 1 chair clockwise: chair start leaves, chair start + g joins (it may wrap past chair n)
        inside += a[(start + g - 1) % n] - a[start - 1]
        best = max(best, inside)   # viz: slide
    # every empty chair inside the best window needs 1 cousin from outside: 1 swap each
    print(g - best)


main()
