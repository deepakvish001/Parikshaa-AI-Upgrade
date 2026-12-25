import sys


def closest_total(score, target):
    # Return the total of three different players that is closest to target.
    s = sorted(score)
    n = len(s)
    best = s[0] + s[1] + s[2]
    far = abs(best - target)
    for i in range(n - 2):
        lo = i + 1
        hi = n - 1
        first = s[i]
        while lo < hi:
            total = first + s[lo] + s[hi]  # viz: try
            d = total - target
            if d < 0:
                lo += 1
                d = -d
            else:
                hi -= 1
            if d <= far and (d < far or total < best):
                best = total
                far = d
    return best


def main():
    data = sys.stdin.read().split()
    target = int(data[1])
    score = [int(x) for x in data[2:]]
    print(closest_total(score, target))


main()
