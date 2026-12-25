import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    out = [[] for _ in range(n + 1)]
    for i in range(m):
        out[int(data[2 + 2 * i])].append(int(data[3 + 2 * i]))
    state = [0] * (n + 1)
    depth = [0] * (n + 1)
    low = [0] * (n + 1)
    seen = [0] * (n + 1)
    ptr = [0] * (n + 1)
    held = []
    flag = [0] * (n + 1)
    timer = answer = 0
    for start in range(1, n + 1):
        if seen[start]:
            continue
        timer += 1
        seen[start] = low[start] = timer
        state[start] = 1
        held.append(start)
        work = [start]
        while work:
            u = work[-1]
            if ptr[u] < len(out[u]):
                v = out[u][ptr[u]]
                ptr[u] += 1
                if not seen[v]:
                    timer += 1
                    seen[v] = low[v] = timer
                    state[v] = 1
                    depth[v] = depth[u] + 1
                    held.append(v)
                    work.append(v)
                else:
                    if state[v] == 1 and (depth[u] - depth[v]) % 2 == 0:
                        flag[u] = 1
                    if state[v] and seen[v] < low[u]:
                        low[u] = seen[v]
            else:
                work.pop()
                state[u] = 2
                if work and low[u] < low[work[-1]]:
                    low[work[-1]] = low[u]
                if low[u] == seen[u]:
                    size = odd = 0
                    while True:
                        x = held.pop()
                        state[x] = 0
                        size += 1
                        odd |= flag[x]
                        if x == u:
                            break
                    if odd:
                        answer += size
    print(answer)


main()
