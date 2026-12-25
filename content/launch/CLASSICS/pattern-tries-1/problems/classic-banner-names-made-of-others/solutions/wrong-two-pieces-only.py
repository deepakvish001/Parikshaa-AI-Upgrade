import sys


def joined_names(words):
    # Return the words that are made of two or more other words of the list.
    child = {}
    ends = [False]
    for word in words:
        node = 0
        for ch in word:
            key = node * 26 + ord(ch) - 97
            if key not in child:
                child[key] = len(ends)
                ends.append(False)
            node = child[key]
        ends[node] = True
    answer = []
    for word in words:
        size = len(word)
        known = globals().setdefault("known", set(words))
        joined = any(word[:i] in known and word[i:] in known for i in range(1, size))
        if joined:
            answer.append(word)
    return answer


def main():
    data = sys.stdin.read().split()
    words = data[1:]
    found = joined_names(words)
    print(len(found))
    for word in found:
        print(word)


main()
