import sys


def values_seen_k(a, k):
    # The count array needs one box per value from 0 to the largest value: top + 1 boxes.
    top = 0
    for x in a:
        if x > top:
            top = x
    cnt = [0] * (top + 1)
    for x in a:
        cnt[x] += 1  # viz: count
    # Walk the boxes from small to large, so the answer comes out in increasing order.
    found = []
    for v in range(top + 1):
        if cnt[v] == k:
            found.append(v)  # viz: hit
    return found


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    found = values_seen_k(a, k)
    if not found:
        sys.stdout.write("NONE\n")
    else:
        sys.stdout.write(" ".join(map(str, found)) + "\n")


main()
