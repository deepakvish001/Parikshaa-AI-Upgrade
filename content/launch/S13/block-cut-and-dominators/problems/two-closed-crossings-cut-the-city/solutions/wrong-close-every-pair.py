import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[:2]
    out = [[] for _ in range(n + 1)]
    for u, v in zip(data[2::2], data[3::2]):
        out[u].append(v)
    pairs = 0
    for x in range(2, n):
        for y in range(x + 1, n):
            seen, todo = {1, x, y}, [1]
            while todo:
                for z in out[todo.pop()]:
                    if z not in seen:
                        seen.add(z)
                        todo.append(z)
            pairs += n not in seen
    print(pairs)


main()
