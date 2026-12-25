import sys


def count_squads(speed, limit):
    # Return the number of safe squads modulo 998244353.
    mod = 998244353
    a = sorted(speed)
    n = len(a)
    power = [1] * n
    for k in range(1, n):
        power[k] = power[k - 1] * 2 % mod
    i = 0
    j = n - 1
    total = 0
    while i <= j:
        if a[i] + a[j] <= limit:  # viz: pair
            total += power[j - i]
            i += 1
        else:
            j -= 1
    return total % mod


def main():
    data = sys.stdin.read().split()
    limit = int(data[1])
    speed = [int(x) for x in data[2:]]
    print(count_squads(speed, limit))


main()
