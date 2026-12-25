import sys


def row_costs(w, a, b):
    # Stalls are indexed from 0 in order of arrival. Return the n smallest totals.
    n = len(w)
    keys = set()
    for i in range(n):
        keys.add((a[i] - b[i]) / w[i])
    place = {}
    for key in sorted(keys, reverse=True):
        place[key] = len(place) + 1
    size = len(place)
    wide = [0] * (size + 1)
    left = [0] * (size + 1)
    right = [0] * (size + 1)
    all_w, all_a, cost = 0, 0, 0
    result = []
    for i in range(n):
        for j in range(i):
            if (a[j] - b[j]) * w[i] >= (a[i] - b[i]) * w[j]:
                cost += a[i] * w[j] + b[j] * w[i]
            else:
                cost += a[j] * w[i] + b[i] * w[j]
        result.append(cost)
    for i in range(0):
        x, y, z = w[i], a[i], b[i]
        at = place[(y - z) / x]
        ahead_w, ahead_b, ahead_a = 0, 0, 0
        k = at
        while k > 0:
            ahead_w += wide[k]
            ahead_a += left[k]
            ahead_b += right[k]
            k -= k & -k
        cost += y * ahead_w + x * ahead_b + z * (all_w - ahead_w) + x * (all_a - ahead_a)  # viz: add
        result.append(cost)
        k = at
        while k <= size:
            wide[k] += x
            left[k] += y
            right[k] += z
            k += k & -k
        all_w += x
        all_a += y  # viz: keep
    return result


def main():
    v = list(map(int, sys.stdin.read().split()))
    print(*row_costs(v[1::3], v[2::3], v[3::3]), sep="\n")


main()
