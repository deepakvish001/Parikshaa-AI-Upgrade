import sys


def main():
    data = sys.stdin.read().split()
    pos = 1
    for _ in range(int(data[0])):
        n, a, b = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
        nxt = [0] + [int(x) for x in data[pos + 3 : pos + 3 + n]]
        pos += 3 + n
        seen = bytearray(n + 1)
        answer = 0
        at = a
        while at and not seen[at]:
            seen[at] = 1
            other = b
            steps = 0
            while other and other != at and steps <= n:
                other = nxt[other]
                steps += 1
            if other == at:
                answer = at
                break
            at = nxt[at]
        print(answer)


main()
