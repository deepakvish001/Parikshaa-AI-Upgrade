import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, limit, q = data[0], data[1], data[2]
    held = {}
    worst = None
    for i in range(q):
        kind, m, k = data[3 + 3 * i: 6 + 3 * i]
        if not 1 <= m <= n:
            print(f"no member {m} | id {m}" if kind == 1 else f"other: no member {m}")
        elif held.get(m, 0) + k > limit:
            extra = held.get(m, 0) + k - limit
            text = f"member {m} is over by {extra}"
            print(f"{text} | extra {extra}" if kind == 1 else f"runtime: {text}")
            if worst is None or extra > worst[0]:
                worst = (extra, text, m)
        else:
            held[m] = held.get(m, 0) + k
            print(f"lent {held[m]}")
    print("worst: none" if worst is None else f"worst: {worst[1]} | member {worst[2]}")


main()
