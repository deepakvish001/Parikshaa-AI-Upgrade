import sys


def main():
    data = sys.stdin.read().split()
    a = [int(x) for x in data[1:]]
    n = len(a)
    for i in range(n):
        for j in range(i + 1, n):
            if a[j] <= a[i]:
                continue
            for k in range(j + 1, n):
                if a[k] > a[j]:
                    print("YES")
                    return
    print("NO")


main()
