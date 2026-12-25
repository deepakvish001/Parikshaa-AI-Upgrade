import sys


def dark_signals(n, first, last):
    # Signal i has cables from the points first[i]..last[i]. Return the answers for 1..n.
    up, jump, depth = [0] * (n + 1), [0] * (n + 1), [0] * (n + 1)

    def meet(a, b):
        # lowest common ancestor with one long jump a node
        if depth[a] < depth[b]:
            a, b = b, a
        goal = depth[b]
        while depth[a] > goal:
            a = jump[a] if depth[jump[a]] >= goal else up[a]
        while a != b:
            if jump[a] != jump[b]:
                a, b = jump[a], jump[b]
            else:
                a, b = up[a], up[b]
        return a

    # table[k][j]: the shallowest of meet(i - 1, i) for the 2^k values i that end at j
    table = [[0]]
    for i in range(1, n + 1):
        l, r = first[i], last[i]
        if l == r:
            p = l
        else:
            k = (r - l).bit_length() - 1
            p, other = table[k][r], table[k][l + (1 << k)]
            if depth[other] < depth[p]:
                p = other
        up[i] = p  # viz: feed
        depth[i] = depth[p] + 1
        j = jump[p]
        jump[i] = jump[j] if depth[p] - depth[j] == depth[j] - depth[jump[j]] else p
        best, k = meet(i - 1, i), 0
        table[0].append(best)
        while 2 << k <= i:
            other = table[k][i - (1 << k)]
            if depth[other] < depth[best]:
                best = other
            k += 1
            if k == len(table):
                table.append([0] * i)
            table[k].append(best)
    below = [0] * (n + 1)
    for i in range(n, 0, -1):
        below[up[i]] += below[i] + 1
    return below[1:]


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    print(*dark_signals(data[0], [0] + data[1::2], [0] + data[2::2]))


main()
