import sys


def main():
    tape, tune = sys.stdin.read().split()
    back = tape[::-1]
    m = len(tune)
    best = [0] + [10**9] * m
    for end in range(1, m + 1):
        for start in range(end):
            if best[start] + 1 < best[end]:
                piece = tune[start:end]
                if piece in tape or piece in back:
                    best[end] = best[start] + 1
    print(best[m] if best[m] < 10**9 else -1)


main()
