import sys
from collections import deque


def main():
    data = iter(map(int, sys.stdin.read().split()))
    slips = deque()
    for _ in range(next(data)):
        kind = next(data)
        if kind == 1:
            slips.append(next(data))
        elif slips:
            print(slips.popleft())
        else:
            print("empty")
    print(" ".join(["left"] + [str(x) for x in slips]))
    next(data)
    p = next(data)
    new = sorted(next(data) for _ in range(p))
    print(" ".join(["cooked"] + [str(x) for x in new]))
    print("order ok")


main()
