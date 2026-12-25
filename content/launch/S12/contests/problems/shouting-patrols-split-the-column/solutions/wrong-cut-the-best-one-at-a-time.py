import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    patrol = data[2:]

    def noises(a, b):
        seen = {}
        noise = 0
        out = []
        for i in range(a, b):
            count, total = seen.get(patrol[i], (0, 0))
            noise += count * i - total
            seen[patrol[i]] = (count + 1, total + i)
            out.append(noise)
        return out

    def best_split(a, b):
        first = noises(a, b)
        seen = {}
        noise = 0
        second = [0] * (b - a)
        for i in range(b - 1, a - 1, -1):
            count, total = seen.get(patrol[i], (0, 0))
            noise += total - count * i
            seen[patrol[i]] = (count + 1, total + i)
            second[i - a] = noise
        gain, cut = max((first[-1] - first[c - a - 1] - second[c - a], c) for c in range(a + 1, b))
        return gain, cut

    blocks = [(0, n)]
    saved = [best_split(0, n) if n > 1 else None]
    for _ in range(k - 1):
        at = max((i for i in range(len(blocks)) if saved[i]), key=lambda i: saved[i][0])
        a, b = blocks[at]
        cut = saved[at][1]
        blocks[at] = (a, cut)
        blocks.append((cut, b))
        saved[at] = best_split(a, cut) if cut - a > 1 else None
        saved.append(best_split(cut, b) if b - cut > 1 else None)
    print(sum(noises(a, b)[-1] for a, b in blocks))


main()
