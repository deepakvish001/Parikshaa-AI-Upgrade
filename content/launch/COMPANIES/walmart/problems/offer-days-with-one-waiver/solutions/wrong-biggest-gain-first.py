import sys


def best_offers(n, k, gain, rest):
    picked = []
    for day in sorted(range(n), key=lambda d: -gain[d]):
        trial = sorted(picked + [day])
        if len(trial) <= k and sum(1 for x, y in zip(trial, trial[1:]) if y <= x + rest[x]) <= 1:
            picked = trial
    return sum(gain[d] for d in picked)
    used = [0] * (n + 1)
    free = [0] * (n + 1)
    for _ in range(k):
        new_used = [0] * (n + 1)
        new_free = [0] * (n + 1)
        for i in range(n - 1, -1, -1):
            later = i + rest[i] + 1
            if later > n:
                later = n
            a = gain[i] + used[later]
            b = gain[i] + free[later]
            if gain[i] + used[i + 1] > b:
                b = gain[i] + used[i + 1]
            new_used[i] = a if a > new_used[i + 1] else new_used[i + 1]
            new_free[i] = b if b > new_free[i + 1] else new_free[i + 1]  # viz: day
        used, free = new_used, new_free
    return free[0]


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    gain = [int(x) for x in data[2:2 + n]]
    rest = [int(x) for x in data[2 + n:2 + 2 * n]]
    print(best_offers(n, k, gain, rest))


main()
