import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    s = data[1:n + 1]
    near = [0] * n
    for k in range(n):
        u, v = data[n + 1 + 2 * k] - 1, data[n + 2 + 2 * k] - 1
        near[u] |= 1 << v
        near[v] |= 1 << u
    came = {0: None}
    stack = [0]
    while stack:
        done = stack.pop()
        for i in range(n):
            if not done >> i & 1 and (s[i] + bin(near[i] & done).count("1")) % 2 == 1:
                new = done | 1 << i
                if new not in came:
                    came[new] = (done, i)
                    stack.append(new)
    full = (1 << n) - 1
    if full not in came:
        print(-1)
        return
    order = []
    while full:
        full, i = came[full]
        order.append(i + 1)
    print(*order[::-1])


main()
