import sys


def list_rising(n, a):
    # Return the different never-falling sequences of length 2 or more.
    found = []
    path = []

    def grow(start):
        if len(path) >= 2:
            found.append(path[:])
        used = set()
        for i in range(start, n):
            if (i > start and a[i] == a[i - 1]) or (path and a[i] < path[-1]):
                continue
            used.add(a[i])
            path.append(a[i])  # viz: take
            grow(i + 1)
            path.pop()

    grow(0)
    return found


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:]]
    found = list_rising(n, a)
    if not found:
        print("none")
    else:
        print("\n".join(" ".join(map(str, row)) for row in found))


main()
