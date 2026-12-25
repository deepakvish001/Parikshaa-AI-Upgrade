import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    out = [[] for _ in range(n)]
    for i in range(m):
        out[int(data[2 + 2 * i]) - 1].append(int(data[3 + 2 * i]) - 1)
    seen = {(v, 1 << v) for v in range(n)}
    todo = list(seen)
    while todo:
        u, mask = todo.pop()
        for v in out[u]:
            state = (v, mask | 1 << v)
            if state not in seen:
                seen.add(state)
                todo.append(state)
    best = max(bin(mask).count("1") for _, mask in seen)
    common = (1 << n) - 1
    for _, mask in seen:
        if bin(mask).count("1") == best:
            common &= mask
    print(best, bin(common).count("1"))


main()
