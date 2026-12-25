import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    m = [int(x) for x in data[1:]]
    result = []
    for start in range(n):
        at = start
        while True:
            asked = None
            for d in range(1, n):
                near = [j for j in (at - d, at + d) if 0 <= j < n and m[j] > m[at]]
                if near:
                    asked = max(near, key=lambda j: (m[j], -j))
                    break
            if asked is None:
                break
            at = asked
        result.append(at + 1)
    print(*result)


main()
