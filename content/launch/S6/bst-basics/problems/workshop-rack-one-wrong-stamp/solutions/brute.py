import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    val, left, right = [0] * (n + 1), [0] * (n + 1), [0] * (n + 1)
    for i in range(1, n + 1):
        val[i], left[i], right[i] = map(int, data[3 * i - 2:3 * i + 1])

    def good():
        todo = [(1, 0, 10**9 + 1)]
        while todo:
            u, lo, hi = todo.pop()
            if not lo < val[u] < hi:
                return False
            if left[u]:
                todo.append((left[u], lo, val[u]))
            if right[u]:
                todo.append((right[u], val[u], hi))
        return True

    if good():
        print(0, 0)
        return
    tries = {1, 10**9}
    for v in val[1:]:
        tries.update((v - 1, v + 1))
    tries = [v for v in tries if 1 <= v <= 10**9]
    found = []
    for u in range(1, n + 1):
        old = val[u]
        for v in tries:
            val[u] = v
            if good():
                found.append(u)
                break
        val[u] = old
    if found:
        print(len(found), found[0])
    else:
        print(-1, -1)


main()
