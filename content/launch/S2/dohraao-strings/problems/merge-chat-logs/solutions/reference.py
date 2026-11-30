import sys


def merge_logs(a, b):
    # Two indices, one per log. Always write the earlier line; on equal times the first log goes first.
    merged = []
    i = 0
    j = 0
    while i < len(a) and j < len(b):
        ta = a[i][:5]
        tb = b[j][:5]
        if ta <= tb:
            merged.append(a[i])  # viz: take-a
            i += 1
        else:
            merged.append(b[j])  # viz: take-b
            j += 1
    while i < len(a):
        merged.append(a[i])  # viz: rest-a
        i += 1
    while j < len(b):
        merged.append(b[j])  # viz: rest-b
        j += 1
    return merged


def main():
    lines = sys.stdin.read().split("\n")
    n, m = map(int, lines[0].split())
    a = lines[1:n + 1]
    b = lines[n + 1:n + m + 1]
    sys.stdout.write("\n".join(merge_logs(a, b)) + "\n")


main()
