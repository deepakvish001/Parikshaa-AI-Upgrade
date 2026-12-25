import sys


def flip_junctions(n, lanes):
    # lanes is a list of (u, v, r). Return a string of n characters, '0' or '1'.
    out = [[] for _ in range(n + 1)]
    for u, v, r in lanes:
        out[u].append((v, r))
    num = [0] * (n + 1)
    low = [0] * (n + 1)
    comp = [0] * (n + 1)
    mark = [0] * (n + 1)
    pos = [0] * (n + 1)
    stack = []
    timer = groups = 0
    for start in range(1, n + 1):
        if num[start]:
            continue
        timer += 1
        num[start] = low[start] = timer
        stack.append(start)
        call = [start]
        while call:
            at = call[-1]
            if pos[at] < len(out[at]):
                to, r = out[at][pos[at]]
                pos[at] += 1
                if not num[to]:
                    timer += 1
                    num[to] = low[to] = timer
                    mark[to] = mark[at] ^ r
                    stack.append(to)
                    call.append(to)
                elif not comp[to]:
                    low[at] = min(low[at], num[to])
            else:
                call.pop()  # viz: done
                if call:
                    low[call[-1]] = min(low[call[-1]], low[at])
                if low[at] == num[at]:
                    groups += 1
                    while True:
                        x = stack.pop()
                        comp[x] = groups
                        if x == at:
                            break
    flips = [False] * (groups + 1)
    state = [0] * (n + 1)
    for start in range(1, n + 1):
        if state[start]:
            continue
        state[start] = 1
        walk = [(start, iter(out[start]))]
        while walk:
            at, rest = walk[-1]
            for to, r in rest:
                if state[to] == 0:
                    state[to] = 1
                    walk.append((to, iter(out[to])))
                    break
                if state[to] == 1 and mark[at] ^ r != mark[to]:
                    flips[comp[at]] = True
            else:
                state[at] = 2
                walk.pop()
    return "".join("1" if flips[comp[x]] else "0" for x in range(1, n + 1))


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    lanes = [tuple(data[i:i + 3]) for i in range(2, 2 + 3 * m, 3)]
    print(flip_junctions(n, lanes))


main()
