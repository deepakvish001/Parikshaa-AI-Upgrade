import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        w, k = data[at], data[at + 1]
        at += 2
        words = []
        for _ in range(w):
            size = data[at + 1]
            words.append((data[at], data[at + 2:at + 2 + size]))
            at += 2 + size
        rows = []
        while len(rows) < k:
            seen = {}
            for weight, word in words:
                for i in range(1, len(word)):
                    pair = (word[i - 1], word[i])
                    seen[pair] = seen.get(pair, 0) + weight
            if not seen:
                break
            top = max(seen.values())
            pair = sorted(p for p in seen if seen[p] == top)[0]
            new = 256 + len(rows)
            rows.append((pair[0], pair[1], top))
            fresh = []
            for weight, word in words:
                left = []
                for x in word:
                    if left and left[-1] == pair[0] and x == pair[1]:
                        left[-1] = new
                    else:
                        left.append(x)
                fresh.append((weight, left))
            words = fresh
        print(len(rows), sum(weight * len(word) for weight, word in words))
        for row in rows:
            print(*row)


main()
