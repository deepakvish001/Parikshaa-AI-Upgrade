import sys


def common_village(r, c, lists):
    # lists[i] is the sorted list of postman i. Return the smallest code in all lists, or -1.
    seen = {}
    for row in lists:
        for v in row:
            seen[v] = seen.get(v, 0) + 1
    for v in sorted(seen):
        if seen[v] >= r:
            return v
    return -1
    at = [0] * r
    for x in lists[0]:
        everywhere = True
        for i in range(1, r):
            row = lists[i]
            while at[i] < c and row[at[i]] < x:
                at[i] += 1
            if at[i] == c:
                return -1
            if row[at[i]] != x:
                everywhere = False
                break
        if everywhere:  # viz: try
            return x  # viz: done
    return -1


def main():
    data = sys.stdin.read().split()
    r, c = int(data[0]), int(data[1])
    lists = [[int(x) for x in data[2 + i * c:2 + (i + 1) * c]] for i in range(r)]
    print(common_village(r, c, lists))


main()
