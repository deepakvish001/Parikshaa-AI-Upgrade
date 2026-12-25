import sys


def min_extension(l, r, k, m):
    # Help posts stand at every multiple of k. Return the smallest length to add to [l, r].
    first = -(-l // k)
    last = r // k
    need = m - (last - first + 1)  # viz: count
    if need <= 0:
        return 0
    left = l - (first - 1) * k
    right = (last + 1) * k - r
    if need == 1:
        return min(left, right)
    return min(left, right) + (need - 1) * k


def main():
    data = sys.stdin.read().split()
    out = []
    for c in range(int(data[0])):
        l, r, k, m = map(int, data[1 + 4 * c:5 + 4 * c])
        out.append(min_extension(l, r, k, m))
    print("\n".join(map(str, out)))


main()
