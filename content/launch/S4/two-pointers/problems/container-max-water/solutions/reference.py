import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    h = [int(x) for x in data[1:1 + n]]   # h[0..n-1]: pole 1 is h[0]
    l, r = 0, n - 1   # the 2 fingers start at the first and the last pole
    best = 0
    while l < r:
        area = (r - l) * min(h[l], h[r])
        best = max(best, area)   # viz: area
        if h[l] < h[r]:
            l += 1   # viz: move-left
        else:
            r -= 1   # viz: move-right
    sys.stdout.write(str(best) + "\n")


main()
