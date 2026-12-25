import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    diff = [0] * (n + 1)
    direct = [0] * n
    run = 0
    ways = 0
    for i in range(n):
        run = (run + diff[i]) % 1000000007
        ways = (run + direct[i] + (i == 0)) % 1000000007
        if i == n - 1:
            break
        step, stops = data[1 + 2 * i], data[2 + 2 * i]
        last = min(stops, (n - 1 - i) // step)
        if not last:
            continue
        if step <= 80:
            diff[i + step] += ways
            diff[i + last * step + 1] -= ways
        else:
            for at in range(i + step, i + last * step + 1, step):
                direct[at] += ways
    print(ways)


main()
