import sys


def count_free_pairs(n, m, days):
    # days[d][i] is "1" if note i was yes on day d. Return the number of independent pairs.
    cnt = [sum(1 for day in days if day[i] == "1") for i in range(m)]
    pairs = 0
    for i in range(m):
        for j in range(i + 1, m):
            both = sum(1 for day in days if day[i] == "1" and day[j] == "1")
            if both * n == cnt[i] * cnt[j]:  # viz: pair
                pairs += 1
    return pairs


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    print(count_free_pairs(n, m, data[2:]))


main()
