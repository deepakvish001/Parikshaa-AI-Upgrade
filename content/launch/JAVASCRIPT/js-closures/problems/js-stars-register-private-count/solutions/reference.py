import sys


def main():
    data = iter(sys.stdin.read().split())
    n = int(next(data))
    q = int(next(data))
    stars = [0] * (n + 1)
    out = []
    for _ in range(q):
        op = next(data)
        s = int(next(data))
        if op == "1":
            stars[s] += 1
        elif op == "2":
            stars[s] = max(0, stars[s] - 1)
        else:
            next(data)
        out.append(str(stars[s]))
    print("\n".join(out))


main()
