import sys


def heaviest_labels(n, k, sizes, labels):
    # labels[i] is a path like "a/b/c". Return (total, [(label, size), ...]).
    total = 0
    size_of = {}
    files = {}
    for i in range(n):
        total += sizes[i] * (labels[i].count("/") + 1)
        path = ""
        for part in labels[i].split("/"):
            path = path + "/" + part if path else part
            size_of[path] = size_of.get(path, 0) + sizes[i]
            files[path] = files.get(path, 0) + 1
    order = sorted(size_of, key=lambda t: (-size_of[t], files[t], t))
    return total, [(t, size_of[t]) for t in order[:k]]


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    sizes = [int(x) for x in data[2::2]]
    labels = data[3::2]
    total, top = heaviest_labels(n, k, sizes, labels)
    print(total)
    for tag, size in top:
        print(tag, size)


main()
