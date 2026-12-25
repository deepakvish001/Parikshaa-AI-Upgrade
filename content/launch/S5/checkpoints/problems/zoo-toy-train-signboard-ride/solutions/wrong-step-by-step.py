import sys


def ride_stars(start, k, nxt, star):
    # nxt[i] and star[i] belong to enclosure i (index 0 is unused). Return the total stars.
    total, at = 0, start
    while at and k:
        total += star[at]
        at = nxt[at]
        k -= 1
    return total
    when = [-1] * len(nxt)
    before = [0]
    at = start
    while at and when[at] < 0 and len(before) - 1 < k:
        when[at] = len(before) - 1  # viz: visit
        before.append(before[-1] + star[at])
        at = nxt[at]
    done = len(before) - 1
    if not at or done == k:
        return before[done]
    first = when[at]
    size = done - first
    loops, rest = divmod(k - first, size)
    return before[first] + loops * (before[done] - before[first]) + before[first + rest] - before[first]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, start, k = data[0], data[1], data[2]
    nxt = [0] + data[3:3 + n]
    star = [0] + data[3 + n:]
    print(ride_stars(start, k, nxt, star))


main()
