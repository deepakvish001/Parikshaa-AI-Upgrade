def main():
    n = int(input())
    best_roll, best = 0, -1
    for _ in range(n):
        roll, maths, science = map(int, input().split())
        print(roll, maths + science)
        if maths + science > best:
            best, best_roll = maths + science, roll
    print(best_roll)


main()
