import sys
from collections import deque

out = []


def main():
    data = sys.stdin.buffer.read().split()
    n, m = int(data[0]), int(data[1])
    line = deque(name.decode() for name in data[2:2 + n])
    shift = 0
    for i in range(m):
        k = int(data[2 + n + i])
        shift = (shift + k % n) % n                 # viz: round
    for j in range(shift):
        moved = line.popleft()
        line.append(moved)                          # viz: move
    out.append(" ".join(line))                      # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
