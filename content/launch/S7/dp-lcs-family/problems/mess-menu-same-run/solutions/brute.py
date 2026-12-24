import sys


def main():
    a, b = sys.stdin.read().split()
    found = []
    for i in range(len(a)):
        for j in range(len(b)):
            k = 0
            while i + k < len(a) and j + k < len(b) and a[i + k] == b[j + k]:
                k += 1
            if k:
                found.append((-k, i + 1))
    if not found:
        print(0, 0)
    else:
        k, i = min(found)
        print(-k, i)


main()
