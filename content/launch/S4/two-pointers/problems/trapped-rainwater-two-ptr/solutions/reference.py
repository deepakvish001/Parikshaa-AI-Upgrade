import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    h = [int(x) for x in data[1:1 + n]]   # h[0..n-1]: column 1 is h[0]
    l, r = 0, n - 1
    left_max = 0    # tallest column in h[0..l]
    right_max = 0   # tallest column in h[r..n-1]
    water = 0
    while l < r:
        if h[l] < h[r]:
            # a wall at least h[r] > h[l] stands on the right, so left_max decides column l
            left_max = max(left_max, h[l])
            water += left_max - h[l]   # viz: left
            l += 1
        else:
            # a wall at least h[l] >= h[r] stands on the left, so right_max decides column r
            right_max = max(right_max, h[r])
            water += right_max - h[r]   # viz: right
            r -= 1
    sys.stdout.write(str(water) + "\n")


main()
