import sys


def worst_delay(p, t, d):
    # Lists are indexed from 0; p[i] is the crate number (from 1) on top of crate i, or 0.
    # Return the smallest possible largest delay.
    n = len(t)
    due = d[:]
    for i in range(n - 1, -1, -1):
        if p[i]:
            due[p[i] - 1] = min(due[p[i] - 1], due[i] - t[i])  # viz: pull
    below = [0] * n
    for i in range(n):
        if p[i]:
            below[p[i] - 1] += 1
    gone = [False] * n
    time, worst = sum(t), 0
    for _ in range(n):
        last = -1
        for i in range(n):
            if not gone[i] and below[i] == 0 and (last < 0 or d[i] > d[last]):
                last = i
        gone[last] = True
        worst = max(worst, time - d[last])
        time -= t[last]
        if p[last]:
            below[p[last] - 1] -= 1
    return worst


def main():
    v = list(map(int, sys.stdin.read().split()))
    print(worst_delay(v[1::3], v[2::3], v[3::3]))


main()
