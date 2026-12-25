import sys


def new_machines(n, r, up, busy, has):
    # up[i] for i = 2..n; busy and has are strings, character 0 is office 1.
    far = 10**9
    wait = [-far] * (n + 1)
    near = [far] * (n + 1)
    for i in range(1, n + 1):
        if busy[i - 1] == "1":
            wait[i] = 0
        if has[i - 1] == "1":
            near[i] = 0
    count = 0
    for v in range(n, 0, -1):
        if wait[v] + near[v] <= r:  # viz: office
            wait[v] = -far
        if wait[v] == r or (v == 1 and wait[v] >= 0):
            count += 1
            near[v] = 0
            wait[v] = -far
        if v > 1:
            p = up[v]
            wait[p] = max(wait[p], wait[v] + 1)
            near[p] = min(near[p], near[v] + 1)
    return count


def main():
    data = sys.stdin.read().split()
    n, r = int(data[0]), int(data[1])
    up = [0, 0] + [int(x) for x in data[2:n + 1]]
    print(new_machines(n, r, up, data[n + 1], data[n + 2]))


main()
