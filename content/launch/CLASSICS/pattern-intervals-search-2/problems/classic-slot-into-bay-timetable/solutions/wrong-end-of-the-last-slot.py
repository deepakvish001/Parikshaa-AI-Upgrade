import sys


def add_booking(slots, s, e):
    result = []
    i, n = 0, len(slots)
    while i < n and slots[i][1] < s:
        result.append(slots[i])  # viz: before
        i += 1
    while i < n and slots[i][0] <= e:
        s, last = min(s, slots[i][0]), slots[i][1]  # viz: join
        i += 1
        if i == n or slots[i][0] > e:
            e = last
    result.append((s, e))
    while i < n:
        result.append(slots[i])  # viz: after
        i += 1
    return result


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n = next(data)
    slots = [(next(data), next(data)) for _ in range(n)]
    s, e = next(data), next(data)
    result = add_booking(slots, s, e)
    print(len(result))
    for a, b in result:
        print(a, b)


main()
