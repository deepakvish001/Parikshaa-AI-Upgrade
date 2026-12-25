import sys


def stream_hits(words, stream):
    # words are the codes; return a string of 0 and 1, one for each letter of stream.
    root = {}
    for word in words:
        node = root
        for letter in reversed(word):
            node = node.setdefault(letter, {})
        node["$"] = True  # viz: add
    marks = []
    first = 0
    for i in range(len(stream)):
        node = root
        hit = "0"
        for j in range(i, first - 1, -1):
            node = node.get(stream[j])
            if node is None:
                break
            if "$" in node:
                hit = "1"
                break
        marks.append(hit)
        if hit == "1":
            first = i + 1
    return "".join(marks)


def main():
    data = sys.stdin.read().split()
    w = int(data[0])
    print(stream_hits(data[1:1 + w], data[1 + w]))


main()
