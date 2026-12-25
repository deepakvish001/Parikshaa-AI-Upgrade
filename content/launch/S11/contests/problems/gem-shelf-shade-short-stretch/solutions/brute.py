import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, t, a = data[0], data[1], data[2:]
    best = None
    for left in range(n):
        made = {0}
        for right in range(left, n):
            made |= {x ^ a[right] for x in made}
            if t in made:
                found = (right - left + 1, left + 1)
                if best is None or found < best:
                    best = found
                break
    if best is None:
        print(-1)
    else:
        print(*best)


main()
