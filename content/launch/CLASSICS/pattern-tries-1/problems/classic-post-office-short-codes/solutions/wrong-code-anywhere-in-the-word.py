import sys


def shorten_words(codes, words):
    # Return a new list: every word replaced by the shortest code it begins with.
    return [min((c for c in codes if c in word), key=len, default=word) for word in words]
    root = {}
    for code in codes:
        node = root
        for ch in code:
            node = node.setdefault(ch, {})
        node["end"] = True
    fresh = []
    for word in words:
        node, cut = root, len(word)
        for i, ch in enumerate(word):
            node = node.get(ch)
            if node is None:
                break
            if "end" in node:
                cut = i + 1
                break
        fresh.append(word[:cut])  # viz: word
    return fresh


def main():
    data = sys.stdin.read().split()
    m = int(data[0])
    codes = data[1:1 + m]
    words = data[2 + m:]
    print(" ".join(shorten_words(codes, words)))


main()
