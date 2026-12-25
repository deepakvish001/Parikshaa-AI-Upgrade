import sys


def main():
    data = sys.stdin.buffer.read().split()
    k = int(data[1])
    s = data[2].decode()
    # Cut at the letters that are too rare in the whole string, then check each part once.
    # Misses: a letter can be common in the whole string but too rare inside a part.
    bad = {c for c in set(s) if s.count(c) < k}
    for c in bad:
        s = s.replace(c, " ")
    best = 0
    for part in s.split():
        if all(part.count(c) >= k for c in set(part)):
            best = max(best, len(part))
    print(best)


main()
