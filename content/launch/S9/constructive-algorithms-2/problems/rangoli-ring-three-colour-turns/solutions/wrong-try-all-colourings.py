import sys
import itertools


def main():
    data = sys.stdin.read().split()
    n, d, ring = int(data[0]), int(data[1]), data[2]
    choices = ["RYG" if ch == "." else ch for ch in ring]
    order = "RYG"
    for colours in itertools.product(*choices):
        score = 0
        good = True
        for i in range(n):
            step = (order.index(colours[(i + 1) % n]) - order.index(colours[i])) % 3
            if step == 0:
                good = False
                break
            score += 1 if step == 1 else -1
        if good and score == d:
            print("".join(colours))
            return
    print(-1)


main()
