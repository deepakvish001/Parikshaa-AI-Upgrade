import sys
import math


def cut(text):
    words, now = [], ""
    for ch in text.lower() + " ":
        if ch in "abcdefghijklmnopqrstuvwxyz0123456789":
            now += ch
        elif now:
            words.append(now)
            now = ""
    return words


def main():
    lines = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(lines[0])):
        n, K, m, alpha = lines[at].split()
        n, K, m, alpha = int(n), int(K), int(m), float(alpha)
        at += 1
        size = [0] * K
        count = [{} for _ in range(K)]
        vocab = set()
        for _ in range(n):
            label, text = lines[at].split(" ", 1)
            at += 1
            c = int(label)
            size[c] += 1
            for w in cut(text):
                vocab.add(w)
                count[c][w] = count[c].get(w, 0) + 1
        for _ in range(m):
            words = cut(lines[at])
            at += 1
            known = [w for w in words if w in vocab]
            found = []
            for c in range(K):
                if size[c] == 0:
                    continue
                under = sum(count[c].values()) + alpha * len(vocab)
                s = math.log(size[c] / n)
                for w in known:
                    s += math.log((count[c].get(w, 0) + alpha) / under)
                found.append((c, s))
            top = max(s for c, s in found)
            c, s = [f for f in found if f[1] >= top - 1e-9][0]
            print(c, "%.8f" % s, len(words) - len(known))


main()
