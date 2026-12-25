import sys
from operator import add, sub


def min_total_days(d, g, need, r):
    # Return the smallest possible sum of merge days.
    n = len(d)
    size = 1 << n
    one = [0] * size
    two = [0] * size
    for kind, mask in zip(need, r):
        if kind == 1:
            one[mask] += 1
        else:
            two[mask] += 1
    for bit in range(n):
        half = 1 << bit
        for low in range(0, size, 2 * half):
            mid = low + half
            one[mid:mid + half] = map(add, one[mid:mid + half], one[low:mid])
            two[mid:mid + half] = map(add, two[mid:mid + half], two[low:mid])
    count = list(map(add, one, two))
    for bit in range(n):
        half = 1 << bit
        for low in range(0, size, 2 * half):
            mid = low + half
            count[low:mid] = map(add, count[low:mid], map(sub, two[mid:mid + half], two[low:mid]))
    waiting = count[::-1]
    done, total = 0, 0
    while done < size - 1:
        choice, rate = -1, -1.0
        for i in range(n):
            if not done >> i & 1 and g[i] & done == g[i]:
                gain = sum(1 for kind, mask in zip(need, r) if mask >> i & 1 and bin(mask & done).count("1") < kind)
                if gain / d[i] > rate:
                    choice, rate = i, gain / d[i]
        total += d[choice] * waiting[done]
        done |= 1 << choice
    return total
    far = 1 << 62
    best = [far] * size
    best[0] = 0
    for done in range(size - 1):
        base = best[done]
        if base == far:
            continue
        pending = waiting[done]  # viz: state
        free = size - 1 - done
        while free:
            bit = free & -free
            free -= bit
            i = bit.bit_length() - 1
            if g[i] & done == g[i]:
                value = base + d[i] * pending
                if value < best[done | bit]:
                    best[done | bit] = value
    return best[size - 1]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    d = data[2:2 + n]
    g = data[2 + n:2 + 2 * n]
    rest = data[2 + 2 * n:]
    print(min_total_days(d, g, rest[0::2], rest[1::2]))


main()
