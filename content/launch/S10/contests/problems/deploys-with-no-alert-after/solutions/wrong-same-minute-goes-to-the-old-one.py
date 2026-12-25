import sys


def safe_deploys(deploys, alerts, w):
    # Return the number of deploys that get no blame.
    quiet = 0
    j = 0
    n, m = len(deploys), len(alerts)
    for i in range(n):
        d = deploys[i]  # viz: quiet
        while j < m and alerts[j] <= d:
            j += 1
        loud = j < m and alerts[j] - d <= w and (i + 1 == n or alerts[j] < deploys[i + 1])
        if not loud:
            quiet += 1
    return quiet


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, w = data[:3]
    print(safe_deploys(data[3:3 + n], data[3 + n:3 + n + m], w))


main()
