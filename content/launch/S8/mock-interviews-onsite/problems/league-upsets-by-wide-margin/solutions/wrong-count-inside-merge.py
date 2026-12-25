import sys


def count_upsets(rating, D):
    total = 0

    def order(lo, hi):
        nonlocal total
        if hi - lo == 1:
            return [rating[lo]]
        mid = (lo + hi) // 2
        left, right = order(lo, mid), order(mid, hi)
        out, i, j = [], 0, 0
        while i < len(left) and j < len(right):
            if left[i] <= right[j]:
                if right[j] - left[i] > D:
                    total += len(right) - j
                out.append(left[i])
                i += 1
            else:
                out.append(right[j])
                j += 1
        return out + left[i:] + right[j:]

    order(0, len(rating))
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(count_upsets(data[2:], data[1]))


main()
