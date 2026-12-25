import sys


def fewest_switches(a, b, c):
    n, m = len(a), len(b)
    far = len(c) + 1
    fa = [far] * (m + 1)
    fb = [far] * (m + 1)
    for i in range(n + 1):
        for j in range(m + 1):
            if i == 0 and j == 0:
                fa[0] = fb[0] = 0
                continue
            x = far
            if i and a[i - 1] == c[i + j - 1]:
                x = fa[j]
                if fb[j] + 1 < x:
                    x = fb[j] + 1
            y = far
            if j and b[j - 1] == c[i + j - 1]:
                y = fb[j - 1]
                if fa[j - 1] + 1 < y:
                    y = fa[j - 1] + 1
            fa[j], fb[j] = x, y  # viz: cell
    best = min(fa[m], fb[m])
    return best + 1 if best < far else -1


def main():
    a, b, c = sys.stdin.read().split()
    print(fewest_switches(a, b, c))


main()
