import sys


def least_noise(n, k, patrol):
    value = [0] + patrol
    count = [0] * (n + 1)
    total = [0] * (n + 1)
    left, right, noise = 1, 0, 0
    far = float("inf")
    best = [0] + [far] * n
    for layer in range(1, k + 1):
        new = [far] * (n + 1)
        work = [(layer, n, layer - 1, n - 1)]
        while work:
            low, high, from_cut, to_cut = work.pop()
            end = (low + high) // 2
            top = min(end - 1, to_cut)
            start = from_cut + 1
            while left > start:
                left -= 1
                v = value[left]
                noise += total[v] - count[v] * left
                count[v] += 1
                total[v] += left
            while right < end:
                right += 1
                v = value[right]
                noise += count[v] * right - total[v]
                count[v] += 1
                total[v] += right
            while left < start:
                v = value[left]
                count[v] -= 1
                total[v] -= left
                noise -= total[v] - count[v] * left
                left += 1
            while right > end:
                v = value[right]
                count[v] -= 1
                total[v] -= right
                noise -= count[v] * right - total[v]
                right -= 1
            found, where = far, from_cut
            cut = from_cut
            while True:
                candidate = best[cut] + noise
                if candidate < found:
                    found, where = candidate, cut
                if cut == top:
                    break
                cut += 1
                v = value[left]
                count[v] -= 1
                total[v] -= left
                noise -= total[v] - count[v] * left
                left += 1
            new[end] = found  # viz: cell
            if low < end:
                work.append((low, end - 1, from_cut, where))
            if end < high:
                work.append((end + 1, high, where, to_cut))
        best = new
    return best[n]


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(least_noise(data[0], data[1], data[2:]))


main()
