import sys


def fixes_within(a, b, k):
    i = j = used = 0
    while i < len(a) and j < len(b):
        if a[i] == b[j]:
            i += 1
            j += 1
            continue
        used += 1
        if a[i + 1:i + 2] == b[j]:
            i += 1
        elif b[j + 1:j + 2] == a[i]:
            j += 1
        else:
            i += 1
            j += 1
    used += len(a) - i + len(b) - j
    return used if used <= k else -1


a, b, k = sys.stdin.read().split()
print(fixes_within(a, b, int(k)))
