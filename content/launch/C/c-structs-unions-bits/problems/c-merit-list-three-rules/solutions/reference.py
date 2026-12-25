def main():
    n = int(input())
    rows = [tuple(map(int, input().split())) for _ in range(n)]
    for roll, marks, absent in sorted(rows, key=lambda r: (-r[1], r[2], r[0])):
        print(roll, marks, absent)


main()
