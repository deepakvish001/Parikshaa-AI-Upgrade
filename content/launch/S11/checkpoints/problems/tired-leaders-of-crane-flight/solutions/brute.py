import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    s = data[2:2 + n]
    t = data[2 + n:]
    out = [-1] * q
    order = sorted(range(q), key=lambda j: t[j])
    line = deque((i + 1, s[i]) for i in range(n))
    clock, at = 0, 0
    while line and at < q:
        crane, strength = line.popleft()
        clock += strength
        while at < q and t[order[at]] <= clock:
            out[order[at]] = crane
            at += 1
        if strength > 1:
            line.append((crane, strength - 1))
    print(*out)


from collections import deque
main()
