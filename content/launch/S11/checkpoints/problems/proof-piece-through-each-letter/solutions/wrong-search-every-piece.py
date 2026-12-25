import sys


def main():
    data = sys.stdin.read().split()
    s, t = data[0], data[1]
    n = len(s)
    out = []
    for p in range(n):
        answer = -1
        for length in range(1, n + 1):
            for start in range(max(0, p - length + 1), min(p, n - length) + 1):
                piece = s[start:start + length]
                if s.find(piece) == start and s.find(piece, start + 1) < 0 and piece not in t:
                    answer = length
                    break
            if answer > 0:
                break
        out.append(answer)
    print(*out)


main()
