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
    front = {}
    for word in words:
        node = front
        for letter in word:
            node = node.setdefault(letter, {})
        node["$"] = True
    node = front
    for letter in stream:
        node = node.get(letter) or front.get(letter) or front
        marks.append("1" if "$" in node else "0")
    return "".join(marks)


def main():
    data = sys.stdin.read().split()
    w = int(data[0])
    print(stream_hits(data[1:1 + w], data[1 + w]))


main()
