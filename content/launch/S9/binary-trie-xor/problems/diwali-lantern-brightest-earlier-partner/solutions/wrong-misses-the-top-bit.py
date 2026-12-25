import sys


def brightest_partners(n, code):
    # Return a list of (glow, ways) pairs, one for each lantern.
    child = [0] * (2 * (30 * n + 2))
    through = [0] * (30 * n + 2)
    nodes = 1
    answer = []
    for i, value in enumerate(code):
        if i == 0:
            answer.append((-1, 0))
        else:
            node, glow = 1, 0
            for b in range(28, -1, -1):
                want = ((value >> b) & 1) ^ 1
                nxt = child[2 * node + want]
                if nxt:
                    glow |= 1 << b
                else:
                    nxt = child[2 * node + (want ^ 1)]
                node = nxt
            answer.append((glow, through[node]))  # viz: ask
        node = 1
        for b in range(28, -1, -1):
            slot = 2 * node + ((value >> b) & 1)
            if not child[slot]:
                nodes += 1
                child[slot] = nodes
            node = child[slot]
            through[node] += 1
        added = i + 1  # viz: add
    return answer


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    for glow, ways in brightest_partners(n, [int(x) for x in data[1:]]):
        print(glow, ways)


main()
