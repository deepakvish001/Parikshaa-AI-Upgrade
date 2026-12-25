import sys


def main():
    s = sys.stdin.read().split()[0]
    n = len(s)
    tunes = set(s[i:j] for i in range(n) for j in range(i + 1, n + 1))
    total = 0
    for tune in tunes:
        covered = set()
        for i in range(n):
            if s.startswith(tune, i):
                covered.update(range(i, i + len(tune)))
        total += len(covered)
    print(total)


main()
