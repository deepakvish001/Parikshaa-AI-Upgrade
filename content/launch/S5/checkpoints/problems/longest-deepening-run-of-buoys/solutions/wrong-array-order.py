import sys


def deepest_run(head, depth, nxt):
    # depth[i] and nxt[i] describe buoy i (index 0 is unused). Return the length.
    best = run = 0
    before = 0
    at = 1
    while at:
        run = run + 1 if run and depth[at] > before else 1  # viz: walk
        best = max(best, run)
        before = depth[at]
        at = at + 1 if at + 1 < len(depth) else 0
    return best


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, head = data[0], data[1]
    depth = [0] + data[2:2 + n]
    nxt = [0] + data[2 + n:2 + 2 * n]
    print(deepest_run(head, depth, nxt))


main()
