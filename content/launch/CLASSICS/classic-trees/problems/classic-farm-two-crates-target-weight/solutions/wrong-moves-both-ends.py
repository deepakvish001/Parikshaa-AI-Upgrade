import sys


def two_crates(n, val, left, right, k):
    # Nodes 1..n, root 1, 0 means no child. Return (light, heavy) or (0, 0).
    lo, hi = [], []

    def push(stack, x, side):
        while x:
            stack.append(x)
            x = side[x]

    push(lo, 1, left)
    push(hi, 1, right)
    while val[lo[-1]] < val[hi[-1]]:
        total = val[lo[-1]] + val[hi[-1]]  # viz: sum
        if total == k:
            return val[lo[-1]], val[hi[-1]]
        x = lo.pop()
        push(lo, right[x], left)
        if not lo:
            break
        x = hi.pop()
        push(hi, left[x], right)
        if not hi:
            break
    return 0, 0


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, k = d[0], d[1]
    val, left, right = [0] + d[2::3], [0] + d[3::3], [0] + d[4::3]
    print(*two_crates(n, val, left, right, k))


main()
