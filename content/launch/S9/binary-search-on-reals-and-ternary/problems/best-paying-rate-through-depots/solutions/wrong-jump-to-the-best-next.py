import sys
from collections import deque


def best_rate(pay, minutes, hop):
    # Return the largest total pay divided by total minutes.
    low, high = 0.0, 0.0
    for i, (p, t) in enumerate(zip(pay, minutes)):
        high = max(high, p / t)  # viz: depot
    n = len(pay)
    at, got, spent = 0, pay[0], minutes[0]
    while at < n - 1:
        at = max(range(at + 1, min(n, at + hop + 1)), key=lambda j: (pay[j] / minutes[j], j))
        got += pay[at]
        spent += minutes[at]
    return got / spent
    for _ in range(50):
        rate = (low + high) / 2
        total = [0.0] * n
        total[0] = pay[0] - rate * minutes[0]
        window = deque([0])
        for i in range(1, n):
            if window[0] < i - hop:
                window.popleft()
            here = total[window[0]] + pay[i] - rate * minutes[i]
            total[i] = here
            while window and total[window[-1]] <= here:
                window.pop()
            window.append(i)
        if total[n - 1] >= 0:
            low = rate
        else:
            high = rate
    return low  # viz: done


def main():
    data = [int(t) for t in sys.stdin.read().split()]
    n, hop = data[0], data[1]
    print("%.9f" % best_rate(data[2:2 + n], data[2 + n:2 + 2 * n], hop))


main()
