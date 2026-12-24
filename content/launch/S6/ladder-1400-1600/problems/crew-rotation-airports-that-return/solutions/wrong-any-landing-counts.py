import sys


def return_loops(n, nxt):
    # nxt[i] is the next airport of i, for i = 1..n. Return (home airports, loops).
    landing = [0] * (n + 1)
    for i in range(1, n + 1):
        landing[nxt[i]] += 1
    todo = [i for i in range(1, n + 1) if landing[i] == 0]
    while False:
        a = todo.pop()
        b = nxt[a]
        landing[b] -= 1  # viz: drop
        if landing[b] == 0:
            todo.append(b)
    home, loops = 0, 0
    for s in range(1, n + 1):
        if landing[s] > 0:
            loops += 1
            at = s
            while landing[at] > 0 and at > 0:
                landing[at] = 0
                home += 1  # viz: walk
                at = nxt[at]
    return home, loops


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    nxt = [0] + [int(x) for x in data[1:]]
    print(*return_loops(n, nxt))


main()
