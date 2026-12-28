import sys
import numpy as np


def piece_number(piece, p):
    x = 0
    for ch in piece:
        x = (x * 131 + ord(ch)) % p
    return x


def copied_pairs(texts, k, a, b, p, need):
    bags = [{s[i:i + k] for i in range(max(1, len(s) - k + 1))} for s in texts]
    sig = np.empty((len(texts), len(a)), dtype=np.int64)
    for r, bag in enumerate(bags):
        x = np.array([piece_number(s, p) for s in bag], dtype=np.int64)
        sig[r] = ((x[:, None] * a + b) % p).min(axis=0)
    same = (sig[:, None, :] == sig[None, :, :]).sum(axis=2)
    out = []
    for i, j in np.argwhere(np.triu(same >= need, 1)):
        if min(len(texts[i]), len(texts[j])) < k:
            continue
        both = len(bags[i] & bags[j])
        true = both / (len(bags[i]) + len(bags[j]) - both)
        out.append((int(i), int(j), same[i, j] / len(a), true))
    return out


def main():
    rows = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(rows[0])):
        n, k, m, p, need = map(int, rows[at].split())
        a = np.array(rows[at + 1].split(), dtype=np.int64)
        b = np.array(rows[at + 2].split(), dtype=np.int64)
        texts = rows[at + 3:at + 3 + n]
        at += 3 + n
        out = copied_pairs(texts, k, a, b, p, need)
        print(len(out))
        for i, j, estimate, true in out:
            print("%d %d %.6f %.6f" % (i, j, estimate, true))


main()
