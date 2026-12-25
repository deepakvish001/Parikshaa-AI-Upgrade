import sys


def main():
    data = sys.stdin.read().split()
    w = data[1:]
    ids = []
    trie = {}
    for word in w:
        node = trie
        path = []
        for ch in word:
            node = node.setdefault(ch, {})
            path.append(id(node))
        ids.append(path)
    count = {}
    left = list(range(len(w)))
    total = 0
    answer = []
    while left:
        best, pick = None, 0
        for at, i in enumerate(left):
            extra = 0
            for key in ids[i]:
                extra += count.get(key, 0)
            if best is None or extra < best:
                best, pick = extra, at
        i = left[pick]
        left[pick] = left[-1]
        left.pop()
        for key in ids[i]:
            count[key] = count.get(key, 0) + 1
        total += best
        answer.append(total)
    print(*answer)


main()
