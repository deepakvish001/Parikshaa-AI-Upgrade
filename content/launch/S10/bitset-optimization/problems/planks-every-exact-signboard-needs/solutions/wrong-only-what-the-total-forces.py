import sys


def needed_planks(w, a):
    n = len(a)
    mask = (1 << (w + 1)) - 1
    before = [1]
    for x in a:
        before.append((before[-1] | (before[-1] << x)) & mask)
    if not before[n] >> w & 1:
        return None
    return [i + 1 for i in range(n) if sum(a) - a[i] < w]
    left_open = 1 << w
    needed = []
    for i in range(n - 1, -1, -1):
        if not before[i] & left_open:
            needed.append(i + 1)
        left_open |= left_open >> a[i]  # viz: plank
    return needed[::-1]


def main():
    data = list(map(int, sys.stdin.read().split()))
    needed = needed_planks(data[1], data[2:2 + data[0]])
    if needed is None:
        print(-1)
        return
    print(len(needed))
    if needed:
        print(*needed)


main()
