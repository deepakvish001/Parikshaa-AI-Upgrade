import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, k = d[0], d[1]
    left = sorted(d[2:2 + n], reverse=True)
    cap = d[2 + n:2 + n + k]
    for b in range(k):
        room, keep = cap[b], []
        for w in left:
            if w <= room:
                room -= w
            else:
                keep.append(w)
        left = keep
        if not left:
            print(b + 1)
            return
    print(-1)


main()
