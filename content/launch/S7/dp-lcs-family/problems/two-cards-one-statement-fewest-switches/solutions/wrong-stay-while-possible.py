import sys


def main():
    a, b, c = sys.stdin.read().split()
    lists, at = [a, b], [0, 0]
    now = 0 if a[0] == c[0] else 1
    flips = 0
    for z in c:
        if not (at[now] < len(lists[now]) and lists[now][at[now]] == z):
            now = 1 - now
            flips += 1
            if not (at[now] < len(lists[now]) and lists[now][at[now]] == z):
                print(-1)
                return
        at[now] += 1
    print(flips)


main()
