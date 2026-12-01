import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, power = int(data[0]), int(data[1])
    a = sorted(int(x) for x in data[2:2 + n])
    lo, hi = 0, n - 1   # the cheapest and the dearest card not used yet
    score = 0
    best = 0
    while lo <= hi:
        if power >= a[lo]:
            # play the cheapest card face up: pay its value, gain 1 point
            power -= a[lo]
            lo += 1
            score += 1
            best = max(best, score)   # viz: buy
        elif score > 0 and lo < hi:
            # stuck: give up 1 point for the dearest card's value
            power += a[hi]
            hi -= 1
            score -= 1   # viz: sell
        else:
            break
    sys.stdout.write(str(best) + "\n")


main()
