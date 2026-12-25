import sys


def walk(v, d, left, right, seen, nxt):
    if not v:
        return
    if d < len(seen):
        nxt[seen[d]] = v
        seen[d] = v
    else:
        seen.append(v)
    walk(left[v], d + 1, left, right, seen, nxt)
    walk(right[v], d + 1, left, right, seen, nxt)


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    left = [0] + data[1::2]
    right = [0] + data[2::2]
    nxt = [0] * (n + 1)
    walk(1, 0, left, right, [], nxt)
    print(*nxt[1:])


main()
