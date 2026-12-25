import sys


def shared_stations(n, links):
    # links is a list of one-way links (u, v). Return the sum over all pairs.
    out, waiting = [[] for _ in range(n + 1)], [0] * (n + 1)
    for u, v in links:
        out[u].append(v)
        waiting[v] += 1
    gate = [0] * (n + 1)  # the last station that every run to v must pass
    depth = [0] * (n + 1)
    jump = [1] * (n + 1)  # a far ancestor in the tree of gates
    order = [1]
    for v in order:
        if v != 1:
            p = gate[v]
            depth[v] = depth[p] + 1  # viz: gate
            q = jump[p]
            jump[v] = jump[q] if depth[p] - depth[q] == depth[q] - depth[jump[q]] else p
        for x in out[v]:
            if gate[x] == 0:
                gate[x] = v
            else:
                a, b = gate[x], v
                if depth[a] < depth[b]:
                    a, b = b, a
                goal = depth[b]
                while depth[a] > goal:
                    a = jump[a] if depth[jump[a]] >= goal else gate[a]
                while a != b:
                    if jump[a] != jump[b]:
                        a, b = jump[a], jump[b]
                    else:
                        a, b = gate[a], gate[b]
                gate[x] = a
            waiting[x] -= 1
            if waiting[x] == 0:
                order.append(x)
    size, total = [1] * (n + 1), 0
    for v in reversed(order[1:]):
        size[gate[v]] += size[v]
        total += size[v] * (size[v] - 1) // 2
    return total


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    print(shared_stations(data[0], list(zip(data[2::2], data[3::2]))))


main()
