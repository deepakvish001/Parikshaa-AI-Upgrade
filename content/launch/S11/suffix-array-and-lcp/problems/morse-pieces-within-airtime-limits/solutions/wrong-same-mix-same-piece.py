import sys


def main():
    s, lo, hi = sys.stdin.read().split()
    lo, hi = int(lo), int(hi)
    total = 0
    for length in range(1, len(s) + 1):
        seen = set()
        for i in range(len(s) - length + 1):
            piece = s[i:i + length]
            time = length + 2 * piece.count("-")
            if lo <= time <= hi:
                seen.add((time, piece[:1], piece[-1:]))
        total += len(seen)
    print(total)


main()
