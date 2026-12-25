import sys
from collections import deque


def main():
    it = iter(sys.stdin.read().split())
    n, q = int(next(it)), int(next(it))
    duty = deque(next(it) for _ in range(n))
    for _ in range(q):
        op = next(it)
        if op == "F":
            duty.rotate(-(int(next(it)) % n))
        elif op == "K":
            duty.rotate(int(next(it)) % n)
        elif op == "V":
            duty.reverse()
        elif op == "X":
            i = int(next(it)) - 1
            j = int(next(it)) - 1
            duty[i], duty[j] = duty[j], duty[i]
        else:
            print(duty[0])
    print(" ".join(duty))


main()
