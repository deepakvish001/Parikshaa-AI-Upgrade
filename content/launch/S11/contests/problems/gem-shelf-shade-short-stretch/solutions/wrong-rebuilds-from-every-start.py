import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, t, a = data[0], data[1], data[2:]
    best = None
    for start in range(n):
        code = [0] * 30
        for end in range(start, n):
            x = a[end]
            while x:
                top = x.bit_length() - 1
                if not code[top]:
                    code[top] = x
                    break
                x ^= code[top]
            rest = t
            while rest and code[rest.bit_length() - 1]:
                rest ^= code[rest.bit_length() - 1]
            if not rest:
                if best is None or end - start + 1 < best[0]:
                    best = (end - start + 1, start + 1)
                break
    if best is None:
        print(-1)
    else:
        print(*best)


main()
