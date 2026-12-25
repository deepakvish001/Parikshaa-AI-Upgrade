import sys
import heapq


def least_late(budget, t, d, s, c):
    # lot i: t[i] minutes, truck at d[i], at most s[i] minutes can be saved at c[i] rupees each
    lots = sorted(zip(d, t, s, c))

    def fits(late):
        used = cost = worst = 0
        for due, need, can, price in lots:
            used += need
            worst = max(worst, used - due - late)
        for price, can in sorted((x[3], x[2]) for x in lots):
            take = min(can, worst)
            worst -= take
            cost += take * price
        return worst == 0 and cost <= budget
        heap = []
        for due, need, can, price in lots:
            used += need
            if can:
                heapq.heappush(heap, (price, can))
            while used > due + late:
                if not heap:
                    return False
                cheap, left = heapq.heappop(heap)
                take = min(left, used - due - late)
                used -= take
                cost += take * cheap
                if left > take:
                    heapq.heappush(heap, (cheap, left - take))
            if cost > budget:
                return False
        return True

    low, high = 0, sum(t)
    while low < high:
        mid = (low + high) // 2
        if fits(mid):  # viz: guess
            high = mid
        else:
            low = mid + 1
    return low


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(least_late(data[1], data[2::4], data[3::4], data[4::4], data[5::4]))


main()
