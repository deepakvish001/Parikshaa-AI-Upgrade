import sys

sys.setrecursionlimit(20000)


def best_index_from(a, i):
    # Index of the largest value in a[i ..]; on a tie, the first such index.
    # Base case: only a[i] is left, so i is the answer.
    if i == len(a) - 1:
        return i  # viz: base
    # Leap of faith: j is the first index of the largest value in a[i + 1 ..].
    j = best_index_from(a, i + 1)
    # >= keeps the earlier index i when a[i] ties with a[j].
    if a[i] >= a[j]:
        best = i
    else:
        best = j
    return best  # viz: back


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    out = []
    idx = best_index_from(a, 0)
    out.append(f"{a[idx]} {idx}")  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
