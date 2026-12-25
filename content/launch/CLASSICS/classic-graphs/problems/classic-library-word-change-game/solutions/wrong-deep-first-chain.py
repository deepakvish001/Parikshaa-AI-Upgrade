import sys


def min_changes(start, goal, words):
    # Return the fewest one-letter moves from start to goal, or -1.
    unused = set(words)
    if goal not in unused:
        return -1
    unused.discard(start)
    level = [start]
    moves = 0
    while level:
        moves += 1
        after = []
        for word in level[-1:]:
            for i in range(len(word)):
                head, tail = word[:i], word[i + 1:]
                for letter in "abcdefghijklmnopqrstuvwxyz":
                    other = head + letter + tail
                    if other in unused:
                        if other == goal:
                            return moves  # viz: found
                        unused.remove(other)
                        after.append(other)  # viz: queue
        level = level[:-1] + after
    return -1


def main():
    data = sys.stdin.read().split()
    print(min_changes(data[0], data[1], data[3:]))


main()
