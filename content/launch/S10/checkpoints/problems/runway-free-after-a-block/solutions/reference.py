import sys


def runway_free(a, p, ops):
    # a and p are lists for flights 1..n; each op is (kind, x, y, z). Return the answers of kind 2.
    n = len(a)
    size = 1
    while size < n:
        size *= 2
    total = [0] * (2 * size)
    done = [0] * (2 * size)
    for i in range(n):
        total[size + i] = p[i]
        done[size + i] = a[i] + p[i]
    for node in range(size - 1, 0, -1):
        total[node] = total[2 * node] + total[2 * node + 1]
        done[node] = max(done[2 * node] + total[2 * node + 1], done[2 * node + 1])
    answers = []
    for kind, x, y, z in ops:
        if kind == 1:
            node = size + x - 1
            total[node] = z
            done[node] = y + z
            node //= 2
            while node:
                right = 2 * node + 1
                total[node] = total[right - 1] + total[right]
                first = done[right - 1] + total[right]
                done[node] = first if first > done[right] else done[right]
                node //= 2
        else:
            low, high = x - 1 + size, y + size
            front = []
            back = []
            while low < high:
                if low & 1:
                    front.append(low)
                    low += 1
                if high & 1:
                    high -= 1
                    back.append(high)
                low //= 2
                high //= 2
            free = z
            for node in front + back[::-1]:
                free = max(free + total[node], done[node])  # viz: piece
            answers.append(free)
    return answers


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, q = data[0], data[1]
    a = data[2:2 + 2 * n:2]
    p = data[3:2 + 2 * n:2]
    rest = data[2 + 2 * n:]
    ops = [tuple(rest[4 * k:4 * k + 4]) for k in range(q)]
    print(*runway_free(a, p, ops), sep="\n")


main()
