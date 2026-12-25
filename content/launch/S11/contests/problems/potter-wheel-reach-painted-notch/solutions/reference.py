import sys


def turn_wheel(n, m, t):
    # Return the list of anticlockwise turn numbers, or None if impossible.
    total = n * (n + 1) // 2
    need = (total - t) % m
    if need % 2 == 1:
        if m % 2 == 0:
            return None
        need += m
    k = need // 2
    if k > total:
        return None
    chosen = []
    for step in range(n, 0, -1):
        if step <= k:  # viz: pick
            chosen.append(step)
            k -= step
    return chosen


def main():
    n, m, t = map(int, sys.stdin.read().split())
    chosen = turn_wheel(n, m, t)
    if chosen is None:
        print(-1)
        return
    print(len(chosen))
    if chosen:
        print(*chosen)


main()
