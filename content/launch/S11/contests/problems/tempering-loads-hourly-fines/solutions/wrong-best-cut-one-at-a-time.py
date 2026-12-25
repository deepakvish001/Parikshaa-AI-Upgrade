import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    order = sorted(data[2:])
    total = [0]
    for value in order:
        total.append(total[-1] + value)

    def cost(a, b):
        return (b - a) * (total[b] - total[a])

    def best_cut(a, b):
        gain, at = 0, a
        for c in range(a + 1, b):
            g = cost(a, b) - cost(a, c) - cost(c, b)
            if g > gain:
                gain, at = g, c
        return (gain, a, b, at)

    parts = [best_cut(0, n)]
    answer = cost(0, n)
    for _ in range(k - 1):
        top = max(parts)
        if top[0] == 0:
            break
        parts.remove(top)
        answer -= top[0]
        parts.append(best_cut(top[1], top[3]))
        parts.append(best_cut(top[3], top[2]))
    print(answer)


main()
