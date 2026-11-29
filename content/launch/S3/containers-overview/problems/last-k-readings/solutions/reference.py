import sys
from collections import deque

out = []


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    window = deque()   # the last k readings, the oldest at the left end
    total = 0          # the sum of the readings in window
    for i in range(n):
        x = int(data[2 + i])
        window.append(x)
        total += x   # viz: push
        if len(window) > k:
            old = window.popleft()
            total -= old   # viz: pop
        out.append(total)   # viz: emit
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
