import sys


def kth_largest(a, b, ks):
    top = max(max(a), max(b))
    in_a = [0] * (top + 1)
    in_b = [0] * (top + 1)
    for x in a:
        in_a[x] += 1
    for y in b:
        in_b[y] += 1
    exact = [0] * (top + 1)
    above = [0] * (top + 2)
    for d in range(top, 0, -1):
        pairs = sum(in_a[d::d]) * sum(in_b[d::d])
        exact[d] = pairs - sum(exact[2 * d::d])
        above[d] = above[d + 1] + exact[d]  # viz: count
    answers = []
    for k in ks:
        k = above[1] + 1 - k
        low, high = 1, top
        while low < high:
            mid = (low + high + 1) // 2
            if above[mid] >= k:
                low = mid
            else:
                high = mid - 1
        answers.append(low)
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[:3]
    a = data[3:3 + n]
    b = data[3 + n:3 + n + m]
    print("\n".join(map(str, kth_largest(a, b, data[3 + n + m:]))))


main()
