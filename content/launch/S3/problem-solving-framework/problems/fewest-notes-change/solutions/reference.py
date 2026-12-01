import sys

NOTES = [2000, 500, 200, 100, 50, 20, 10, 5, 2, 1]
out = []


def pay(amount):
    # Greedy from the largest note down. For this set of notes it is optimal (the
    # editorial shows why, and a DP checks it on every amount up to 30000).
    counts = []
    rest = amount
    for d in NOTES:
        take = rest // d
        rest -= take * d                                                       # viz: note
        counts.append(take)
    return counts


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    for i in range(1, q + 1):
        amount = int(data[i])
        counts = pay(amount)
        total = sum(counts)
        out.append(" ".join(map(str, [total] + counts)))                       # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
