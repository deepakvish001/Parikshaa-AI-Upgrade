import sys


def least_strength(n, k, lanes):
    # lanes is a list of (u, v, h). Return the smallest strength or -1.
    near = [[] for _ in range(n + 1)]
    for u, v, h in lanes:
        near[u].append((v, h))
        near[v].append((u, h))
    values = sorted({0} | {h for _, _, h in lanes})

    def reaches(x):
        done = [0] * (2 * n + 2)
        now = [2 * 1]
        used = 0
        while now and used <= k:
            later = []
            while now:
                state = now.pop()
                if done[state]:
                    continue
                done[state] = 1  # viz: reach
                gate, helped = state >> 1, state & 1
                if gate == n:
                    return True
                for to, h in near[gate]:
                    if h <= x:
                        now.append(2 * to)
                    elif not helped:
                        later.append(2 * to + 1)
            now = later
            used += 1
        return False

    lo, hi = 0, len(values)
    while lo < hi:
        mid = (lo + hi) // 2
        if reaches(values[mid]):
            hi = mid
        else:
            lo = mid + 1
    return values[lo] if lo < len(values) else -1


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, k = data[:3]
    print(least_strength(n, k, list(zip(data[3::3], data[4::3], data[5::3]))))


main()
