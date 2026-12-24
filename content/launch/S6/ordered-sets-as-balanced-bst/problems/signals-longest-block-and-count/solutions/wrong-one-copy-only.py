import sys
from bisect import bisect_left, insort


def longest_blocks(length, changes):
    # changes is a list of (word, x). Return (longest, how_many) after each change.
    posts = [0, length]
    sizes = [length]
    count = {length: 1}

    def change(size, step):
        if size not in count:
            count[size] = 0
            insort(sizes, size)
        count[size] += step
        if step < 0 and count[size] > 0:
            count[size] = 1
        if count[size] == 0 or step < 0:
            del count[size]
            sizes.pop(bisect_left(sizes, size))

    answers = []
    for op, x in changes:
        i = bisect_left(posts, x)  # viz: find
        if op == "add":
            left, right = posts[i - 1], posts[i]
            change(right - left, -1)
            change(x - left, 1)
            change(right - x, 1)
            posts.insert(i, x)
        else:
            left, right = posts[i - 1], posts[i + 1]
            change(x - left, -1)
            change(right - x, -1)
            change(right - left, 1)
            posts.pop(i)
        answers.append((sizes[-1], count[sizes[-1]]))
    return answers


def main():
    data = sys.stdin.read().split()
    changes = [(data[i], int(data[i + 1])) for i in range(2, len(data), 2)]
    for longest, how_many in longest_blocks(int(data[0]), changes):
        print(longest, how_many)


main()
