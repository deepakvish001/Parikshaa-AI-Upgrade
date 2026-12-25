import sys


def main():
    line = sys.stdin.read().split()[0]
    n = len(line)
    best = n
    for moves in range(n):
        now = line[moves:] + line[:moves]
        wrong = 0
        for i in range(n):
            if now[i] != "01"[i % 2]:
                wrong += 1
        best = min(best, wrong, n - wrong)
    print(best)


main()
