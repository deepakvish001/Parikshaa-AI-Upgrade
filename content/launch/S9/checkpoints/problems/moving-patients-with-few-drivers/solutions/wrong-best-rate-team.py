import sys


def fewest_minutes(m, p, c, t):
    # Return the smallest number of minutes in which p patients can be moved.
    team = sorted(zip(c, t), key=lambda car: car[0] / car[1], reverse=True)[:m]
    c = [car[0] for car in team]
    t = [car[1] for car in team]
    low, high = 1, p * min(t)
    while low < high:
        mid = (low + high) // 2
        gains = sorted([cap * (mid // trip) for cap, trip in zip(c, t)], reverse=True)
        moved = sum(gains[:m])  # viz: try
        if moved >= p:
            high = mid
        else:
            low = mid + 1
    return low


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    print(fewest_minutes(data[1], data[2], data[3::2], data[4::2]))


main()
