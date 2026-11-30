import sys


# Wrong: the count loop walks only g[0], so the letters in every other row are never counted.
def letter_counts(g):
    counts = [0] * 26
    for c in range(len(g[0])):
        counts[ord(g[0][c]) - ord("a")] += 1
    return counts


def best_letter(counts):
    best = 0
    for k in range(1, 26):
        if counts[k] > counts[best]:
            best = k
    return best


data = sys.stdin.read().split()
n = int(data[0])
g = data[2:2 + n]
counts = letter_counts(g)
best = best_letter(counts)
print(chr(ord("a") + best), counts[best])
