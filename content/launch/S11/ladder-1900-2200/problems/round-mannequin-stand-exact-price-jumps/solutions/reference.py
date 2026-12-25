import sys


def arrange_stand(n, s):
    # Return the ranks around the circle, starting with 1, or [] if impossible.
    if s % 2 or s < 2 * n - 2 or s > 2 * (n // 2) * ((n + 1) // 2):
        return []
    half = s // 2
    t = 1
    while t + 1 <= n // 2 and n - 1 + t * t <= half:
        t += 1
    count = t - 1
    extra = half + t * (t + 1) // 2 - n - sum(range(t + 1, 2 * t))
    room = n - 2 * t
    peaks = list(range(t + 1, 2 * t))
    for i in range(count - 1, -1, -1):
        step = min(room, extra)
        peaks[i] += step  # viz: peak
        extra -= step
    chosen = set(peaks)
    order = [1]
    for v in range(t + 1, n):
        if v not in chosen:
            order.append(v)  # viz: rest
    order.append(n)
    for valley, peak in zip(range(2, t + 1), peaks):
        order.append(valley)
        order.append(peak)
    return order


def main():
    n, s = map(int, sys.stdin.read().split())
    order = arrange_stand(n, s)
    if order:
        print(*order)
    else:
        print(-1)


main()
