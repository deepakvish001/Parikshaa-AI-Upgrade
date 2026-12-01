import sys


def skip_every_kth(v, k):
    # A NEW list without the k-th, 2k-th, ... values (positions counted from 1). v is not changed.
    kept = []
    for i in range(len(v)):
        pos = i + 1
        if pos % k == 0:
            continue  # viz: skip
        kept.append(v[i])  # viz: keep
    return kept


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    v = [int(t) for t in data[2:2 + n]]
    kept = skip_every_kth(v, k)
    sys.stdout.write(str(len(kept)) + "\n" + " ".join(map(str, kept)) + "\n")


main()
