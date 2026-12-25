import sys


def smallest_batch(s, demand):
    # Return the smallest number of samosas to fry every morning.
    def enough(c):
        sold = 0
        for day, want in enumerate(demand, 1):
            stale = (day - s) * c
            if stale > sold:
                sold = stale
            sold += want
            if sold > day * c:
                return False
        return True

    low, high = 0, max(demand)
    while low < high:
        mid = (low + high) // 2
        if enough(mid):  # viz: try
            high = mid  # viz: lower
        else:
            low = mid + 1  # viz: raise
    return low


def main():
    data = sys.stdin.read().split()
    n, s = int(data[0]), int(data[1])
    demand = [int(x) for x in data[2:2 + n]]
    print(smallest_batch(s, demand))


main()
