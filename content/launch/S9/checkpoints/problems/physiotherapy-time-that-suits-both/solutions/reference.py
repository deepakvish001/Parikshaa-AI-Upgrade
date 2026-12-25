import sys


def shared_slots(k, patient, physio):
    # Each period is a pair (l, r). Return (blocks, earliest_start).
    a = sorted(patient)
    b = sorted(physio)
    i = 0
    j = 0
    blocks = 0
    earliest = -1
    while i < len(a) and j < len(b):
        start = max(a[i][0], b[j][0])
        end = min(a[i][1], b[j][1])
        if end - start >= k:
            blocks += 1
            if earliest < 0:
                earliest = start
        if a[i][1] < b[j][1]:
            i += 1  # viz: first
        else:
            j += 1  # viz: second
    return blocks, earliest


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, m, k = data[0], data[1], data[2]
    pairs = list(zip(data[3::2], data[4::2]))
    print(*shared_slots(k, pairs[:n], pairs[n:n + m]))


main()
