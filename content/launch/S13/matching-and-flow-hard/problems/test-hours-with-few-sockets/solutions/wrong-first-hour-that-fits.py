import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    a, b, e, k = data[:4]
    busy = set()
    size = [0] * (e + 2)
    plan = []
    for u, v in zip(data[4::2], data[5::2]):
        h = 1
        while size[h] >= k or (u, h) in busy or (-v, h) in busy:
            h += 1
        busy.add((u, h))
        busy.add((-v, h))
        size[h] += 1
        plan.append(h)
    print(max(plan))
    print(*plan)


main()
