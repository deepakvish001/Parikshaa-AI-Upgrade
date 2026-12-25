import sys


def longest_run(n):
    clean = 0
    last = 0
    best = 0
    for place in range(32):
        if (n >> place) & 1:
            clean += 1
        else:
            if clean:
                last = clean
            clean = 0
        changed = min(32, last + clean + 1)
        if changed > best:
            best = changed  # viz: better
    return best


def main():
    data = sys.stdin.read().split()
    print(*[longest_run(int(word)) for word in data[1:]])


main()
