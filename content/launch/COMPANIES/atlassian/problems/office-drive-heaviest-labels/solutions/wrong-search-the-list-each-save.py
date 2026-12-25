import sys


def heaviest_labels(n, k, ids, sizes, labels):
    # labels[i] is a list of the labels of record i. Return (total, [(label, size), ...]).
    live = []
    for i in range(n):
        for j in range(len(live)):
            if ids[live[j]] == ids[i]:
                live[j] = i
                break
        else:
            live.append(i)
    latest = dict(enumerate(live))
    total = 0
    size_of = {}
    files = {}
    for i in latest.values():
        if sizes[i] == 0:
            continue
        total += sizes[i]
        for tag in labels[i]:
            size_of[tag] = size_of.get(tag, 0) + sizes[i]  # viz: add
            files[tag] = files.get(tag, 0) + 1
    order = sorted(size_of, key=lambda t: (-size_of[t], files[t], t))
    return total, [(t, size_of[t]) for t in order[:k]]


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    ids = [int(x) for x in data[2::3]]
    sizes = [int(x) for x in data[3::3]]
    labels = [[] if x == "-" else x.split(",") for x in data[4::3]]
    total, top = heaviest_labels(n, k, ids, sizes, labels)
    print(total)
    for tag, size in top:
        print(tag, size)


main()
