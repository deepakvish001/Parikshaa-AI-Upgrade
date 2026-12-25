import sys


def main():
    s, t = sys.stdin.read().split()
    m = len(t)
    answer = []
    for size in range(1, m + 1):
        best = [0] + [m + 1] * m
        for end in range(1, m + 1):
            for start in range(max(0, end - size), end):
                if best[start] + 1 < best[end] and t[start:end] in s:
                    best[end] = best[start] + 1
        answer.append(best[m] if best[m] <= m else -1)
    print(*answer)


main()
