import sys


def watch_alarm(n, high, low, t):
    # t[0..n-1] are the readings. Return (number of episodes, longest episode).
    on = False
    run = count = longest = 0
    for x in t:
        if not on and x >= high:
            on = True
            count += 1
        elif on and x <= low:
            on = False
        run = run + 1 if on else 0  # viz: read
        longest = max(longest, run)
    return count, longest


def main():
    data = sys.stdin.read().split()
    n, high, low = int(data[0]), int(data[1]), int(data[2])
    t = [int(v) for v in data[3:3 + n]]
    print(*watch_alarm(n, high, low, t))


main()
