import sys


def smallest_fine(n, k, t, w):
    # Order i takes the master t[i] minutes and the apprentice k*t[i]; fine w[i] a minute.
    order = sorted(range(n), key=lambda i: t[i] / w[i])
    big = 10**18
    dp = [0]
    total = 0
    for i in order:
        need, fine = t[i], w[i]
        new = [big] * (total + need + 1)  # viz: start
        slow = k * fine
        for x in range(total + 1):
            now = dp[x]
            if now >= big:
                continue
            a = now + fine * (x + need)
            if a < new[x + need]:
                new[x + need] = a
            b = now + slow * (total - x + need)
            if b < new[x]:
                new[x] = b
        dp = new
        total += need  # viz: done
    return min(dp)


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    t = [int(x) for x in data[2::2]]
    w = [int(x) for x in data[3::2]]
    print(smallest_fine(n, k, t, w))


main()
