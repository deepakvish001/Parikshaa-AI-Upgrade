import sys


def best_firings(v, k, lo, hi, c):
    # Return the largest total of exactly k firings, or None if they do not fit.
    n = len(v)
    if k * lo + (k - 1) * c > n:
        return None
    if n <= 3000:
        free = [True] * n
        got = 0
        for step in range(k):
            pick = None
            for s in range(n):
                total = 0
                for e in range(s, min(n, s + hi)):
                    if not free[e]:
                        break
                    total += v[e]
                    if e - s + 1 >= lo and (pick is None or total > pick[0]):
                        pick = (total, s, e)
            if pick is None:
                break
            got += pick[0]
            for i in range(max(0, pick[1] - c), min(n, pick[2] + 1 + c)):
                free[i] = False
        return got
    unit = 1 << 16
    prefix = [0] * (n + 1)
    for i in range(n):
        prefix[i + 1] = prefix[i] + v[i] * unit

    def run(price):
        bonus = 1 - price * unit
        best = [0] * (n + 1)
        key = [0] * (n + 1)
        window = deque()
        for i in range(1, n + 1):
            top = best[i - 1]
            s = i - lo
            if s >= 0:
                key[s] = best[s - c if s > c else 0] - prefix[s]
                while window and key[window[-1]] <= key[s]:
                    window.pop()
                window.append(s)
            if window:
                if window[0] < i - hi:
                    window.popleft()
                if window:
                    value = key[window[0]] + prefix[i] + bonus
                    if value > top:
                        top = value
            best[i] = top
        return best[n]

    limit = sum(map(abs, v)) + 1
    low, high = -limit, limit
    while low < high:
        mid = (low + high + 1) // 2
        total, used = divmod(run(mid), unit)  # viz: price
        if used >= k:
            low = mid
        else:
            high = mid - 1
    return run(low) // unit + low * k


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k, lo, hi, c = data[:5]
    answer = best_firings(data[5:], k, lo, hi, c)
    print("impossible" if answer is None else answer)


from collections import deque

main()
