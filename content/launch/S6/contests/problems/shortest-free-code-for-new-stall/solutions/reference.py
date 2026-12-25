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
    queue = [0]  # nodes to search, shortest words first
    came = [-1]  # place in the queue of the parent
    used = [""]  # letter that leads to the node
    head = 0
    while head < len(queue):
        node = queue[head]
        for letter in letters:
            child = children[node].get(letter)
            if child is None:
                path = [letter]  # viz: found
                at = head
                while at > 0:
                    path.append(used[at])
                    at = came[at]
                return "".join(reversed(path))
            if not ends[child]:
                queue.append(child)  # viz: push
                came.append(head)
                used.append(letter)
        head += 1
    return "-"


def main():
    data = sys.stdin.read().split()
    k = int(data[1])
    print(free_code(k, data[2:]))


main()
