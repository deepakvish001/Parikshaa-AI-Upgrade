import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n = data[0]
    tunnel = [[] for _ in range(n + 1)]
    for a, b in zip(data[2::2], data[3::2]):
        tunnel[a].append(b)
        tunnel[b].append(a)
    seen = [0] * (n + 1)
    seen[1] = 1
    stack = [1]
    diary = []
    while stack:
        x = stack.pop()
        diary.append(x)
        for y in sorted(tunnel[x], reverse=True):
            if not seen[y]:
                seen[y] = 1
                stack.append(y)
    print(*diary)


main()
