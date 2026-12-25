import math


def main():
    d = iter(__import__("sys").stdin.read().split())
    for _ in range(int(next(d))):
        total = 0
        out = []
        for _ in range(int(next(d))):
            v = math.trunc(float(next(d)))
            total += v
            out.append(str(v))
        print(" ".join(out))
        print(total)


main()
