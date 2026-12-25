import sys


def main():
    s, k = sys.stdin.read().split()
    k = int(k)
    total = 0
    for length in range(1, len(s) + 1):
        seen = {}
        for i in range(len(s) - length + 1):
            run = s[i:i + length]
            seen[run] = seen.get(run, 0) + 1
        total += list(seen.values()).count(k)
        if max(seen.values()) < k:
            break
    print(total)


main()
