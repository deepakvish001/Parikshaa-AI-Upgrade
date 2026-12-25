import sys
from collections import deque

EDGES = set()
STATE = [0, 0]


def ask(a, b):
    STATE[0] += 1
    if STATE[0] > STATE[1]:
        print("Too many questions")
        sys.exit(0)
    return a * 100000 + b in EDGES


def find_kingpin(n):
    line = deque(range(1, n + 1))
    out_by = [0] * (n + 1)
    knew = [False] * (n + 1)
    while len(line) > 1:
        a = line.popleft()
        b = line.popleft()
        if ask(a, b):
            w, lost = b, a
            knew[lost] = True
        else:
            w, lost = a, b
        out_by[lost] = w
        line.append(w)  # viz: match
    k = line[0]
    for x in range(1, n + 1):
        if x == k:
            continue
        met = (x, k) in [(i, out_by[i]) for i in range(1, n + 1)]
        if not (met and not knew[x]) and ask(k, x):
            return -1
        if not (met and knew[x]) and not ask(x, k):
            return -1
    return k


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    for i in range(m):
        EDGES.add(int(data[2 + 2 * i]) * 100000 + int(data[3 + 2 * i]))
    STATE[1] = 3 * (n - 1) - (n.bit_length() - 1)
    print(find_kingpin(n))


main()
