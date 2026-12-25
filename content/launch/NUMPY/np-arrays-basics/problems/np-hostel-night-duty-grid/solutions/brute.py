def main():
    for _ in range(int(input())):
        students, nights, shift = map(int, input().split())
        chart = [[1 if j - i == shift else 0 for j in range(nights)] for i in range(students)]
        for row in chart:
            print(*row)
        free = 0
        for j in range(nights):
            if all(chart[i][j] == 0 for i in range(students)):
                free += 1
        print(free)


main()
