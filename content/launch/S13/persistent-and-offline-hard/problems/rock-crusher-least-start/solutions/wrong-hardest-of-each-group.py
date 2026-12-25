import sys


def least_start(h, tests):
    # h[0..n-1] are the hardnesses, tests holds (l, r), 1-based. Return the list of answers.
    need = [0] * len(tests)
    gained = [0] * len(tests)
    for level in range(max(h).bit_length()):
        low = 1 << level
        high = 2 * low
        group = []
        before = [0]  # before[i]: rocks of this group among the first i
        for x in h:
            if low <= x < high:
                group.append(x)
            before.append(len(group))
        if not group:
            continue
        total = [0]
        for x in group:
            total.append(total[-1] + x)
        smallest = [group]
        half = 1
        while 2 * half <= len(group):
            row = smallest[-1]
            smallest.append(list(map(max, row, row[half:])))
            half *= 2
        for j, (l, r) in enumerate(tests):
            a, b = before[l - 1], before[r]
            if a < b:
                t = (b - a).bit_length() - 1
                row = smallest[t]
                first = max(row[a], row[b - (1 << t)])
                need[j] = max(need[j], first - gained[j])  # viz: group
                gained[j] += total[b] - total[a]
    return need


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q = data[:2]
    h = data[2:2 + n]
    tests = list(zip(data[2 + n::2], data[3 + n::2]))
    print("\n".join(map(str, least_start(h, tests))))


main()
