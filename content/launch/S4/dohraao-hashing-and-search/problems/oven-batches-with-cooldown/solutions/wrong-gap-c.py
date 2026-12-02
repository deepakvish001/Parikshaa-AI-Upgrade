import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, c = int(data[0]), int(data[1])
    freq = {}
    for t in data[2:2 + n]:
        freq[t] = freq.get(t, 0) + 1
    top = max(freq.values())
    ties = sum(1 for f in freq.values() if f == top)
    # Mistake: a round is c minutes, but the batch itself takes 1 minute too, so a round is c + 1
    print(max(n, (top - 1) * c + ties))


main()
