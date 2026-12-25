def main():
    n = int(input())
    a = list(map(int, input().split()))
    best = None
    for i in range(n):
        for j in range(i + 1, n):
            line = a[:]
            line[i], line[j] = line[j], line[i]
            if line < a and (best is None or line > best):
                best = line
    print(*(a if best is None else best))


main()
