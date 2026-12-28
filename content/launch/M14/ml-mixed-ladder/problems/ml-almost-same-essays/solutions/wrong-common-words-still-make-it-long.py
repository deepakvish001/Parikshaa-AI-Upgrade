import sys
import numpy as np


def copied_essays(essays, num, den, common):
    n = len(essays)
    owner = np.repeat(np.arange(n), [len(e) for e in essays])
    entry = np.unique(np.concatenate(essays) * n + owner)
    word, essay = entry // n, entry % n
    _, where, count = np.unique(word, return_inverse=True, return_counts=True)
    keep = count[where] <= common
    word, essay = word[keep], essay[keep]
    size = np.bincount(entry % n, minlength=n)
    found = [np.empty(0, dtype=np.int64)]
    for step in range(1, common):
        same = word[step:] == word[:-step]
        if not same.any():
            break
        found.append(essay[:-step][same] * n + essay[step:][same])
    pair, shared = np.unique(np.concatenate(found), return_counts=True)
    a, b = pair // n, pair % n
    alike = shared * den >= num * (size[a] + size[b] - shared)
    a, b = a[alike], b[alike]
    boss = list(range(n))

    def top(x):
        while boss[x] != x:
            boss[x] = boss[boss[x]]
            x = boss[x]
        return x

    for x, y in zip(a.tolist(), b.tolist()):
        boss[top(x)] = top(y)
    sizes = np.bincount([top(x) for x in range(n)])
    sizes = sizes[sizes > 1]
    return len(a), len(sizes), int(sizes.max()) if len(sizes) else 0


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, num, den, common = [int(v) for v in data[at:at + 4]]
        at += 4
        essays = []
        for _ in range(n):
            size = int(data[at])
            essays.append(data[at + 1:at + 1 + size])
            at += 1 + size
        print(*copied_essays(essays, num, den, common))


main()
