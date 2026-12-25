import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    links = [(int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(m)]
    label = list(range(n + 1))
    changed = True
    while changed:
        changed = False
        for u, v in links:
            if label[u] != label[v]:
                label[u] = label[v] = min(label[u], label[v])
                changed = True
    groups = len(set(label[1:]))
    apart = groups > 1
    loop = m > n - groups
    if apart and loop:
        print("BOTH")
    elif apart:
        print("APART")
    elif loop:
        print("LOOP")
    else:
        print("TREE")


main()
