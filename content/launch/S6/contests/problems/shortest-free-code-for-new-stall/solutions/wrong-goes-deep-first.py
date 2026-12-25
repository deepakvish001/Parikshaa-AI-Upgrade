import sys


def free_code(k, codes):
    # codes is a list of strings over the first k letters. Return the new code, or "-".
    children = [{}]
    ends = [False]
    for code in codes:
        node = 0
        for letter in code:
            if letter not in children[node]:
                children[node][letter] = len(children)
                children.append({})
                ends.append(False)
            node = children[node][letter]
        ends[node] = True

    letters = "abcdefghijklmnopqrstuvwxyz"[:k]
    stack = [(0, "")]
    while stack:
        node, word = stack.pop()
        if node is None:
            return word
        for letter in reversed(letters):
            child = children[node].get(letter)
            if child is None:
                stack.append((None, word + letter))
            elif not ends[child]:
                stack.append((child, word + letter))
    return "-"


def main():
    data = sys.stdin.read().split()
    k = int(data[1])
    print(free_code(k, data[2:]))


main()
