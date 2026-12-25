import sys


def count_plans(n, h):
    mod = 1000000007
    ways = [1] + [0] * n
    starts = []
    sums = [0]
    higher = []
    for i in range(n):
        height = h[i]
        while starts and h[starts[-1]] > height:
            starts.pop()
            sums.pop()
        starts.append(i)
        sums.append((sums[-1] + ways[i]) % mod)
        while higher and h[higher[-1]] <= height:
            higher.pop()
        wall = higher[-1] if higher else -1
        cut = bisect_right(starts, wall)
        ways[i + 1] = (sums[-1] - sums[cut]) % mod  # viz: stage
        higher.append(i)
    return ways[n]


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(count_plans(data[0], data[1:]))


from bisect import bisect_right
main()
