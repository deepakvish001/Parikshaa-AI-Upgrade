import sys


def main():
    data = sys.stdin.read().split()
    tags = [int(x) for x in data[1:]]
    seen = set(tags)
    ok = len(tags) % 2 == 0
    for x in tags:
        if not (2 * x in seen or (x % 2 == 0 and x // 2 in seen)):
            ok = False
    print("YES" if ok else "NO")


main()
