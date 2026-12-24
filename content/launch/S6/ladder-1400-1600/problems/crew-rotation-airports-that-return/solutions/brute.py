import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    up = [0] + [int(x) for x in data[1:]]
    home = 0
    loops = set()
    for s in range(1, n + 1):
        path = []
        at = s
        for _ in range(n):
            path.append(at)
            at = up[at]
            if at == s:
                home += 1
                loops.add(min(path))
                break
    print(home, len(loops))


main()
