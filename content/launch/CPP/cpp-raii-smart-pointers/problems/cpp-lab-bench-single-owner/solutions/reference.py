import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    seat = [None] * (n + 1)
    box = []
    head = alive = 0
    out = []
    for _ in range(q):
        op, x = next(data), next(data)
        y = x
        if op == 1:
            v = next(data)
            if seat[x] is None:
                alive += 1
            seat[x] = v
        elif op == 2:
            y = next(data)
            if x != y and seat[x] is not None:
                if seat[y] is not None:
                    alive -= 1
                seat[y], seat[x] = seat[x], None
        elif op == 3:
            if seat[x] is not None:
                box.append(seat[x])
                seat[x] = None
        elif head < len(box):
            head += 1
            alive -= 1
        p = -1 if seat[x] is None else seat[x]
        r = -1 if seat[y] is None else seat[y]
        out.append(f"{p} {r} {alive}")
    print("\n".join(out))


main()
