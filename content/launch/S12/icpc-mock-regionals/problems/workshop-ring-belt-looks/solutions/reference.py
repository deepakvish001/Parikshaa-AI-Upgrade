import sys


def run_belt(belt, commands):
    # commands holds triples (kind, x, y). Return (list of looks, final belt).
    n = len(belt)
    start, step = 0, 1
    seen = []
    for kind, x, y in commands:
        if kind == 1:
            start = (start - step * x) % n  # viz: turn
        elif kind == 2:
            start = (start + step * (n - 1)) % n  # viz: mirror
            step = -step
        elif kind == 3:
            i = (start + step * (x - 1)) % n
            j = (start + step * (y - 1)) % n
            belt[i], belt[j] = belt[j], belt[i]  # viz: swap
        else:
            seen.append(belt[(start + step * (x - 1)) % n])  # viz: look
    return seen, [belt[(start + step * s) % n] for s in range(n)]


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    belt = [next(data) for _ in range(n)]
    commands = []
    for _ in range(q):
        kind = next(data)
        x = next(data) if kind != 2 else 0
        y = next(data) if kind == 3 else 0
        commands.append((kind, x, y))
    seen, final = run_belt(belt, commands)
    for label in seen:
        print(label)
    print(*final)


main()
