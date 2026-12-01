import sys


def furthest_point(h, E, k):
    # Uses the tows on the first k climbs it meets, and energy on every climb after that.
    tows_left = k
    left = E
    for i in range(len(h) - 1):
        d = h[i + 1] - h[i]
        if d <= 0:
            continue
        if tows_left > 0:
            tows_left -= 1
        else:
            left -= d
            if left < 0:
                return i
    return len(h) - 1


def least_energy(h, k):
    climbs = [h[i + 1] - h[i] for i in range(len(h) - 1) if h[i + 1] > h[i]]
    return sum(climbs[k:])


data = sys.stdin.buffer.read().split()
n, E, k = int(data[0]), int(data[1]), int(data[2])
h = [int(x) for x in data[3:3 + n]]
print(furthest_point(h, E, k), least_energy(h, k))
