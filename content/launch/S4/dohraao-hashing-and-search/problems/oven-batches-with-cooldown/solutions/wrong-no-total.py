import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, c = int(data[0]), int(data[1])
    freq = {}
    for t in data[2:2 + n]:
        freq[t] = freq.get(t, 0) + 1
    top = max(freq.values())
    ties = sum(1 for f in freq.values() if f == top)
    # Mistake: forgets that the oven needs at least n minutes when there are many types
    print((top - 1) * (c + 1) + ties)


main()
