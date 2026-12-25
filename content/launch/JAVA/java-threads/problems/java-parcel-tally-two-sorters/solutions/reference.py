def main():
    q = int(input())
    total = {}
    for _ in range(q):
        a, x, b, y = input().split()
        total[a] = total.get(a, 0) + int(x)
        total[b] = total.get(b, 0) + int(y)
        print(total[a], total[b])
    for c in sorted(total):
        print(c, total[c])


main()
