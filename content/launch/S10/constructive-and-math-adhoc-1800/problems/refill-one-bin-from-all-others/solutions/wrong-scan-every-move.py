import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    k = data[0]
    a = data[1:k + 1]
    b = data[k + 1:]
    if sum(a) != sum(b) or len({(a[i] - b[i]) % k for i in range(k)}) != 1:
        print(-1)
        return
    low = max(0, max(a[i] - b[i] for i in range(k)))
    m = low + (a[0] - b[0] - low) % k
    left = [(b[i] - a[i] + m) // k for i in range(k)]
    have = a[:]
    order = []
    for t in range(m):
        best = -1
        for i in range(k):
            if left[i] > 0 and (best < 0 or have[i] < have[best]):
                best = i
        left[best] -= 1
        have[best] += k
        order.append(best + 1)
        for i in range(k):
            if have[i] - t - 1 < 0:
                print(-1)
                return
    print(m)
    if m:
        print(*order)


main()
