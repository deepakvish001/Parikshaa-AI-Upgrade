import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, m = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    b = [int(x) for x in data[2 + n:2 + n + m]]
    # 1 map for both boxes: +1 for every sweet in A, -1 for every sweet in B.
    # A code's counts match exactly when its value ends at 0.
    diff = {}
    for i in range(n):
        x = a[i]
        diff[x] = diff.get(x, 0) + 1  # viz: plus
    for j in range(m):
        y = b[j]
        diff[y] = diff.get(y, 0) - 1  # viz: minus
    # The map has no useful order, so look at every code and keep the smallest one that is off.
    worst = -1
    for v, d in diff.items():
        if d != 0 and (worst == -1 or v < worst):
            worst = v
    if worst == -1:
        ans = "YES"
    else:
        ans = f"NO {worst}"  # viz: found
    sys.stdout.write(ans + "\n")


main()
