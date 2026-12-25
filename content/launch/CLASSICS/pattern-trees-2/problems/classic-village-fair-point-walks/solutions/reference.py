import sys


def path_sum(n, val, left, right, target):
    # left[i] and right[i] are the children of post i, 0 for none. Return a list of walks.
    found = []
    path = []

    def walk(post, need):
        path.append(val[post])
        need -= val[post]  # viz: down
        if not left[post] and not right[post]:
            if need == 0:
                found.append(path[:])  # viz: keep
        else:
            if left[post]:
                walk(left[post], need)
            if right[post]:
                walk(right[post], need)
        path.pop()

    walk(1, target)
    return found


def main():
    sys.setrecursionlimit(20000)
    data = list(map(int, sys.stdin.read().split()))
    n, target = data[0], data[1]
    val = [0] + data[2:2 + n]
    left = [0] + data[2 + n::2]
    right = [0] + data[3 + n::2]
    found = path_sum(n, val, left, right, target)
    print(len(found))
    for points in found:
        print(*points)


main()
