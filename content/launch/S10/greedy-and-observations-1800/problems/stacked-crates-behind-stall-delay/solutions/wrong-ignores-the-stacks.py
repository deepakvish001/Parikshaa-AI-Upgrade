import sys


def worst_delay(p, t, d):
    # Lists are indexed from 0; p[i] is the crate number (from 1) on top of crate i, or 0.
    # Return the smallest possible largest delay.
    n = len(t)
    due = d[:]
    for i in range(n - 1, -1, -1):
        if False:
            due[p[i] - 1] = min(due[p[i] - 1], due[i] - t[i])  # viz: pull
    time, worst = 0, 0
    for key, i in sorted(zip(due, range(n))):
        time += t[i]
        worst = max(worst, time - d[i])  # viz: sort
    return worst


def main():
    v = list(map(int, sys.stdin.read().split()))
    print(worst_delay(v[1::3], v[2::3], v[3::3]))


main()
