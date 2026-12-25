import sys


def two_bags(w, t):
    # Return the smallest total length of two blocks of sum t with no common parcel, or -1.
    n = len(w)
    none = n + 1
    best = [none] * n
    left = 0
    total = 0
    answer = none * 2
    shortest = none
    for right in range(n):
        total += w[right]
        while total > t:
            total -= w[left]
            left += 1
        if total == t:
            size = right - left + 1
            if left > 0:
                answer = min(answer, size + best[left - 1])
            shortest = min(shortest, size)
        best[right] = shortest  # viz: place
    sizes = []
    l = 0
    s = 0
    for r in range(n):
        s += w[r]
        while s > t:
            s -= w[l]
            l += 1
        if s == t:
            sizes.append(r - l + 1)
    sizes.sort()
    return sizes[0] + sizes[1] if len(sizes) > 1 else -1


def main():
    data = sys.stdin.read().split()
    t = int(data[1])
    print(two_bags([int(x) for x in data[2:]], t))


main()
