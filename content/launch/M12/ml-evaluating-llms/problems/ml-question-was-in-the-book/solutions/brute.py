import sys


def pieces(words, names):
    found = []
    last = None
    for word, name in zip(words, names):
        if name != last:
            found.append([])
            last = name
        found[-1].append(word)
    return found


def stands_in(run, pages):
    for words in pages:
        for i in range(len(words) - len(run) + 1):
            if words[i:i + len(run)] == run:
                return True
    return False


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        m, w, q, n, line = data[at:at + 5]
        at += 5
        rows = []
        for size in (m, m, w, w, q):
            rows.append(data[at:at + size])
            at += size
        pages, questions, right = pieces(rows[0], rows[1]), pieces(rows[2], rows[3]), rows[4]
        shares, clean, dirty = [], [], []
        for words, good in zip(questions, right):
            covered = set()
            for i in range(len(words) - n + 1):
                if stands_in(words[i:i + n], pages):
                    covered.update(range(i, i + n))
            shares.append(len(covered) / len(words))
            (dirty if 100 * len(covered) >= line * len(words) else clean).append(good)
        print(" ".join("%.6f" % s for s in shares))
        print(" ".join("%.6f" % (sum(g) / len(g) if g else -1) for g in (clean, dirty)))


main()
