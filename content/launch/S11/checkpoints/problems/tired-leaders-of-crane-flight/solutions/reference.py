import sys


def leaders(n, q, s, t):
    # s[i] is the strength of crane i + 1, t[j] a minute. Return the q leaders, -1 after the flight.
    ordered = sorted(s)
    plain, square = [0], [0]
    for v in ordered:
        plain.append(plain[-1] + v)
        square.append(square[-1] + v * (v + 1) // 2)

    def minutes(r):
        gone = bisect.bisect_right(ordered, r)
        return square[gone] + r * (plain[n] - plain[gone]) - (n - gone) * r * (r - 1) // 2

    answer = [-1] * q
    asks = []
    for j in range(q):
        if t[j] > square[n]:
            continue
        low, high = 1, ordered[-1]
        while low < high:
            mid = (low + high) // 2
            if minutes(mid) >= t[j]:
                high = mid
            else:
                low = mid + 1
        asks.append((low, t[j] - minutes(low - 1), j))
    asks.sort()

    count, total = [0] * (n + 1), [0] * (n + 1)

    def change(i, c, v):
        while i <= n:
            count[i] += c
            total[i] += v
            i += i & -i

    for i in range(n):
        change(i + 1, 1, s[i])
    weakest = sorted(range(n), key=lambda i: s[i])
    removed = 0
    top = 1 << n.bit_length()
    for r, rest, j in asks:
        while s[weakest[removed]] < r:
            change(weakest[removed] + 1, -1, -s[weakest[removed]])
            removed += 1
        pos, step = 0, top
        while step:
            if pos + step <= n:
                here = total[pos + step] - count[pos + step] * (r - 1)
                if here < rest:
                    pos += step
                    rest -= here
            step >>= 1
        answer[j] = pos + 1  # viz: ask
    return answer


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    print(*leaders(n, q, data[2:2 + n], data[2 + n:]))


import bisect
main()
