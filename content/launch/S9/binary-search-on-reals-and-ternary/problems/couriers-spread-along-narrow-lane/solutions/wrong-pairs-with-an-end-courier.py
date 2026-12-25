import sys


def spread_time(pos, speed, gap):
    # Return the smallest time (a float).
    slow = 1000
    for i, v in enumerate(speed):
        slow = min(slow, v)  # viz: courier
    n = len(pos)
    ends = [(0, j) for j in range(1, n)] + [(i, n - 1) for i in range(n - 1)]
    return max([0.0] + [((j - i) * gap - (pos[j] - pos[i])) / (speed[i] + speed[j]) for i, j in ends])
    low, high = 0.0, 1.0
    pairs = list(zip(pos, speed))
    for _ in range(70):
        mid = (low + high) / 2
        last = -1e18
        for p, v in pairs:
            move = v * mid
            last += gap
            if last < p - move:
                last = p - move
            elif last > p + move:
                low = mid
                break
        else:
            high = mid
    return high if low > 0 else 0.0  # viz: done


def main():
    data = [int(t) for t in sys.stdin.read().split()]
    n, gap = data[0], data[1]
    print("%.9f" % spread_time(data[2:2 + n], data[2 + n:2 + 2 * n], gap))


main()
