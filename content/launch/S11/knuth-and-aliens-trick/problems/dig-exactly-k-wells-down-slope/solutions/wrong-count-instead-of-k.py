import sys


def cheapest_wells(n, k, x, w, d):
    # x, w, d are indexed from 0. Return the smallest total cost.
    def solve(fee):
        slope, base, count, start = [], [], [], []
        head = 0
        cost = runs = hoses = moment = 0
        for j in range(n):
            here = x[j]
            high = cost + d[j] + fee + here * hoses - moment
            more = runs + 1
            begin = 0
            while len(slope) > head:
                gap = here - slope[-1]
                diff = high - base[-1]
                begin = -(-diff // gap) if more < count[-1] else diff // gap + 1
                if begin > start[-1]:
                    break
                slope.pop()
                base.pop()
                count.pop()
                start.pop()
                begin = 0
            slope.append(here)
            base.append(high)
            count.append(more)
            start.append(begin)
            hoses += w[j]
            moment += w[j] * here
            while head + 1 < len(slope) and start[head + 1] <= hoses:
                head += 1
            cost = base[head] - slope[head] * hoses + moment
            runs = count[head]
        return cost, runs

    low, high = -2000000000, 60000000000
    while low < high:
        mid = (low + high) // 2
        value, runs = solve(mid)  # viz: fee
        if runs <= k:
            high = mid
        else:
            low = mid + 1
    value, runs = solve(low)
    return value - low * runs


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    x = [int(v) for v in data[2::3]]
    w = [int(v) for v in data[3::3]]
    d = [int(v) for v in data[4::3]]
    print(cheapest_wells(n, k, x, w, d))


main()
