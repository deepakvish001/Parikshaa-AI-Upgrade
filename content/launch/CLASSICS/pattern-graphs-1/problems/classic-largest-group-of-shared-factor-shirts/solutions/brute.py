import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    seen = [False] * n
    best = 0
    for start in range(n):
        if seen[start]:
            continue
        seen[start] = True
        stack = [start]
        size = 0
        while stack:
            i = stack.pop()
            size += 1
            for j in range(n):
                x, y = a[i], a[j]
                while y:
                    x, y = y, x % y
                if x > 1 and not seen[j]:
                    seen[j] = True
                    stack.append(j)
        best = max(best, size)
    print(best)


main()
