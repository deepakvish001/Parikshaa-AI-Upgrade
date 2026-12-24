import sys


def count_warnings(n, parent, letter, words):
    # parent[i] and letter[i] belong to the trail into hut i, for i = 2..n
    children = [{}]
    ends = [0]
    for word in words:
        node = 0
        for ch in reversed(word):
            if ch not in children[node]:
                children[node][ch] = len(ends)
                children.append({})
                ends.append(0)
            node = children[node][ch]
        ends[node] += 1
    total = 0
    for hut in range(2, n + 1):
        node, at = 0, hut
        while at > 1 and letter[at] in children[node]:
            node = children[node][letter[at]]
            total += ends[node]  # viz: climb
            at = parent[at]
    return total


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    at = 2
    parent = [0, 0]
    letter = [" ", " "]
    if n > 1:
        parent += [int(x) for x in data[at:at + n - 1]]
        at += n - 1
        letter += list(data[at])
        at += 1
    print(count_warnings(n, parent, letter, data[at:at + m]))


main()
