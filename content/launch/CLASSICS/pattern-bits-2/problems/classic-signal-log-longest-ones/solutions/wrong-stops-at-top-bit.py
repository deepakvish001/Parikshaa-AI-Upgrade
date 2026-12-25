import sys


def longest_run(n):
    clean = 0
    changed = 0
    best = 0
    for place in range(max(1, n.bit_length())):
        if (n >> place) & 1:
            clean += 1
            changed += 1
        else:
            changed = clean + 1
            clean = 0
        if changed > best:
            best = changed  # viz: better
    return best


def main():
    data = sys.stdin.read().split()
    print(*[longest_run(int(word)) for word in data[1:]])


main()
