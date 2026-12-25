import sys


def count_sellable(n, c):
    # c has the n colours in order. Return the number of sellable stretches.
    places = [[] for _ in range(n + 1)]
    for i in range(1, n + 1):
        places[c[i - 1]].append(i)
    bad = 0
    seen = [0] * (2 * n + 6)
    for colour in range(1, n + 1):
        blocks = []
        for p in (places[colour] if len(places[colour]) > 2 else []):
            first, last, size = p, p, 1  # viz: take
            while blocks and blocks[-1][1] + blocks[-1][2] + 1 >= first - size:
                before = blocks.pop()
                first, size = before[0], size + before[2]
            blocks.append((first, last, size))
        for first, last, size in blocks:
            low, high = max(1, first - size), min(n, last + size)
            at = high - low + 2
            touched = [at]
            less, other = 0, 0  # viz: block
            seen[at] = 1
            for i in range(low, high + 1):
                if c[i - 1] == colour:
                    less, other = other, less + seen[at]
                    at += 1
                else:
                    less, other = other - seen[at - 1], less
                    at -= 1
                bad += less
                seen[at] += 1
                touched.append(at)
            for t in touched:
                seen[t] = 0
    return (n // 2) * ((n + 1) // 2) - bad


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    print(count_sellable(n, [int(x) for x in data[1:1 + n]]))


main()
