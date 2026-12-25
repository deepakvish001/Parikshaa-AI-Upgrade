import sys


def range_counts(n, parent, num):
    bags = [set() for _ in range(n + 1)]
    ranges = [0] * (n + 1)
    answer = [0] * (n + 1)
    for v in range(n, 0, -1):
        bag, total = bags[v], ranges[v]
        x = num[v]
        if x not in bag:
            total += 1 - (x - 1 in bag) - (x + 1 in bag)
            bag.add(x)  # viz: own
        answer[v] = total
        if v > 1:
            p = parent[v]
            big, small = bags[p], bag
            count = ranges[p]
            if len(small) > len(big):
                big, small = small, big
                count = total
            for y in small:
                if y not in big:
                    count += 1 - (y - 1 in big) - (y + 1 in big)
                    big.add(y)  # viz: pour
            bags[p], ranges[p] = big, count
    return answer[1:]


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    parent = [0, 0] + [int(x) for x in data[1:n]]
    num = [0] + [int(x) for x in data[n:]]
    print(*range_counts(n, parent, num))


main()
