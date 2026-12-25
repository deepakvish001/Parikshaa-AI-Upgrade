def main():
    t = int(input())
    for _ in range(t):
        n, k = map(int, input().split())
        a = list(map(int, input().split()))
        got = []
        i = n - 1
        while i >= 0:
            got.append(a[i])
            i -= k
        print(len(got), *got)


main()
