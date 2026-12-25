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
        good = [False] * size + [True]
        for start in range(size - 1, -1, -1):
            node = 0
            for end in range(start + 1, size + 1):
                node = child.get(node * 26 + ord(word[end - 1]) - 97)
                if node is None:
                    break
                if ends[node] and good[end] and end - start < size:
                    good[start] = True
                    break
        joined = good[0]  # viz: word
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
