import sys


def letters_typed(names):
    # names are in the order the students come. Return one number for each.
    child = {}
    count = [0]
    for name in names:
        node = 0
        for ch in name:
            nxt = child.get((node, ch))
            if nxt is None:
                nxt = child[(node, ch)] = len(count)
                count.append(0)
            node = nxt
            count[node] += 1
    typed = []
    for name in names:
        node = 0
        stop = 0
        for i, ch in enumerate(name):
            node = child[(node, ch)]
            count[node] -= 1
            if not stop and count[node] == 0:
                stop = i + 1
        typed.append(stop or len(name))  # viz: serve
    return typed


def main():
    data = sys.stdin.read().split()
    print(*letters_typed(data[1:]))


main()
