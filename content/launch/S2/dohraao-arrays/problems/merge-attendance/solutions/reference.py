import sys


def merge_lists(a, b):
    # a and b are increasing with no repeats. Return every roll number of either list, increasing, each once.
    i = 0
    j = 0
    merged = []
    while i < len(a) and j < len(b):
        if a[i] < b[j]:
            merged.append(a[i])  # viz: take-a
            i += 1
        elif a[i] > b[j]:
            merged.append(b[j])  # viz: take-b
            j += 1
        else:
            merged.append(a[i])  # viz: both
            i += 1
            j += 1
    while i < len(a):
        merged.append(a[i])  # viz: rest-a
        i += 1
    while j < len(b):
        merged.append(b[j])  # viz: rest-b
        j += 1
    return merged


def main():
    data = sys.stdin.buffer.read().split()
    n, m = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    b = [int(x) for x in data[2 + n:2 + n + m]]
    print(" ".join(map(str, merge_lists(a, b))))


main()
