def main():
    n, q = map(int, input().split())
    row = input().split()
    for _ in range(q):
        i, j = (int(x) - 1 for x in input().split())
        row[i], row[j] = row[j], row[i]
    print(" ".join(row))


main()
