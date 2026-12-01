import sys

# Checklist: (1) the station is free at time 0; (2) when free, it takes the waiting parcel that
# arrived earliest, belt 1 first on a tie; (3) if nothing has arrived, it is idle until the next
# arrival; (4) packing takes s seconds. Each belt is in arrival order, so the earliest waiting
# parcel is always 1 of the 2 belt fronts, and the next parcel is simply the earlier front:
# a merge with 2 pointers. State: i and j (the fronts), cur (when the station is free next),
# longest (the longest idle stretch so far). Times reach about 10^17: Python ints are fine.
out = []


def main():
    data = sys.stdin.buffer.read().split()
    n1, n2 = int(data[0]), int(data[1])
    arr1, size1, arr2, size2 = [], [], [], []
    pos, t = 2, 0
    for _ in range(n1):
        t += int(data[pos])
        arr1.append(t)
        size1.append(int(data[pos + 1]))
        pos += 2
    t = 0
    for _ in range(n2):
        t += int(data[pos])
        arr2.append(t)
        size2.append(int(data[pos + 1]))
        pos += 2

    def belt1_next(i, j):
        # Is the next parcel belt 1's front? Ties go to belt 1.
        if i == n1:
            return False
        return j == n2 or arr1[i] <= arr2[j]

    fin1, fin2 = [0] * n1, [0] * n2
    i = j = 0
    cur = 0
    longest = 0
    while i < n1 or j < n2:
        belt = 1 if belt1_next(i, j) else 2
        arrive = arr1[i] if belt == 1 else arr2[j]
        size = size1[i] if belt == 1 else size2[j]
        start = max(cur, arrive)
        idle = start - cur
        longest = max(longest, idle)
        cur = start + size                                          # viz: pack
        if belt == 1:
            fin1[i] = cur
            i += 1
        else:
            fin2[j] = cur
            j += 1
    out.extend(map(str, fin1))
    out.extend(map(str, fin2))
    out.append(str(longest))                                        # viz: done
    sys.stdout.write("\n".join(out) + "\n")


main()
