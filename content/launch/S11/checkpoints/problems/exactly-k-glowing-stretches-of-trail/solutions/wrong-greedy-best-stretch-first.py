import sys


def best_glow(v, k, a, b):
    # v[0] is enclosure 1. Return the largest sum, or None if k stretches do not fit.
    n = len(v)
    if k * (a + 1) - 1 > n:
        return None
    taken = [False] * (n + 2)
    greedy = 0
    for _ in range(min(k, 40)):
        pick = None
        for i in range(n):
            s = 0
            for j in range(i, min(n, i + b)):
                if taken[j + 1]:
                    break
                s += v[j]
                if j - i + 1 >= a and not taken[i] and not taken[j + 2] and (pick is None or s > pick[0]):
                    pick = (s, i, j)
        if pick is None:
            break
        greedy += pick[0]
        for j in range(pick[1], pick[2] + 1):
            taken[j + 1] = True
    return greedy
    step = 1 << 17
    pre = [0]
    for x in v:
        pre.append(pre[-1] + x * step)

    def run(price):
        # a score packs (sum, count) into one integer
        cost = price * step - 1
        best = [0] * (n + 1)
        window = deque()
        for i in range(a, n + 1):
            j = i - a
            value = (best[j - 1] if j else 0) - pre[j]
            while window and window[-1][1] <= value:
                window.pop()
            window.append((j, value))
            if window[0][0] < i - b:
                window.popleft()
            take = window[0][1] + pre[i] - cost
            prev = best[i - 1]
            best[i] = take if take > prev else prev
        total, used = divmod(best[n], step)
        return total, used

    total_abs = sum(map(abs, v))
    low, high = -total_abs - 1, total_abs + 1
    answer = 0
    while low <= high:
        mid = (low + high) // 2
        total, used = run(mid)  # viz: price
        if used >= k:
            answer = total + mid * k
            low = mid + 1
        else:
            high = mid - 1
    return answer


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, k, a, b = data[:4]
    answer = best_glow(data[4:], k, a, b)
    print("IMPOSSIBLE" if answer is None else answer)


from collections import deque

main()
