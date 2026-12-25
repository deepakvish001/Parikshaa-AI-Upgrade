import sys


def best_glows(n, pipes, tours):
    near = [[] for _ in range(2 * n + 2)]
    for u, v, w in pipes:
        near[2 * u].append((2 * v + 1, w))
        near[2 * v + 1].append((2 * u, w))
        near[2 * u + 1].append((2 * v, w))
        near[2 * v].append((2 * u + 1, w))
    part = [-1] * (2 * n + 2)
    value = [0] * (2 * n + 2)
    bases = []
    for start in range(2, 2 * n + 2):
        if part[start] >= 0:
            continue
        number = len(bases)
        basis = [0] * 30
        size = 0
        part[start] = number
        stack = [start]
        while stack:
            x = stack.pop()
            for y, w in near[x]:
                if part[y] < 0:
                    part[y] = number
                    value[y] = value[x] ^ w
                    stack.append(y)
                elif size < 30:
                    loop = value[x] ^ value[y] ^ w
                    while loop:
                        high = loop.bit_length() - 1
                        if not basis[high]:
                            basis[high] = loop
                            size += 1
                            break
                        loop ^= basis[high]
        bases.append(basis)
    result = []
    for a, b, p in tours:
        s, t = 2 * a, 2 * b + p
        best = -1
        if part[s] == part[t]:
            best = value[s] ^ value[t]
            for vector in reversed(bases[part[s]]):
                if best ^ vector > best:
                    best ^= vector
        result.append(best)  # viz: tour
    return result


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    end = 3 + 3 * m
    pipes = [tuple(data[i : i + 3]) for i in range(3, end, 3)]
    tours = [tuple(data[i : i + 3]) for i in range(end, len(data), 3)]
    print(*best_glows(n, pipes, tours), sep="\n")


main()
