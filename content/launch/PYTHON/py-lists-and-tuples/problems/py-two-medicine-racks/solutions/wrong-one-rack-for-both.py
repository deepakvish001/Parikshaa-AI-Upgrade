import sys


def build_rack(r, c, made={}):
    if (r, c) in made:
        return made[(r, c)]
    counts = [[0] * c for _ in range(r)]
    batches = [[[] for _ in range(c)] for _ in range(r)]
    made[(r, c)] = (counts, batches)
    return counts, batches


def main():
    data = list(map(int, sys.stdin.read().split()))
    r, c, q = data[:3]
    racks = [build_rack(r, c), build_rack(r, c)]
    for k in range(q):
        f, i, j, b = data[3 + 4 * k:7 + 4 * k]
        counts, batches = racks[f - 1]
        counts[i - 1][j - 1] += 1
        batches[i - 1][j - 1].append(b)
        print(counts[i - 1][j - 1], len(batches[i - 1][j - 1]))
    for counts, batches in racks:
        for row, boxes in zip(counts, batches):
            print(" ".join(f"{n}:{sum(box)}" for n, box in zip(row, boxes)))


main()
