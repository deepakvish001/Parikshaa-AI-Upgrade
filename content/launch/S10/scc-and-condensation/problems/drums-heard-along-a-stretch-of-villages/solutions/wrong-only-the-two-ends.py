import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    adj = [[]] + [[int(data[2 * i - 1]), int(data[2 * i])] for i in range(1, n + 1)]
    comp, total = groups(n, adj)
    size = [0] * total
    for x in range(1, n + 1):
        size[comp[x]] += 1
    print(total, max(size))


def groups(n, adj):
    # Tarjan without recursion. A road between two groups goes from the larger number to the smaller.
    seen, low, ptr, comp = [0] * (n + 1), [0] * (n + 1), [0] * (n + 1), [-1] * (n + 1)
    stack, timer, total = [], 0, 0
    for start in range(1, n + 1):
        if seen[start]:
            continue
        timer += 1
        seen[start] = low[start] = timer
        stack.append(start)
        work = [start]
        while work:
            u = work[-1]
            out, i = adj[u], ptr[u]
            if i < len(out):
                v = out[i]
                ptr[u] = i + 1
                if not seen[v]:
                    timer += 1
                    seen[v] = low[v] = timer
                    stack.append(v)
                    work.append(v)
                elif comp[v] < 0 and seen[v] < low[u]:
                    low[u] = seen[v]
            else:
                work.pop()
                if work and low[u] < low[work[-1]]:
                    low[work[-1]] = low[u]
                if low[u] == seen[u]:
                    while True:
                        x = stack.pop()
                        comp[x] = total
                        if x == u:
                            break
                    total += 1
    return comp, total
main()
