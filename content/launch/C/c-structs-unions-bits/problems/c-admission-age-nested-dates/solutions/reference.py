def main():
    n = int(input())
    best_date, best_roll = None, 0
    for _ in range(n):
        roll, d1, m1, y1, d2, m2, y2 = map(int, input().split())
        age = y2 - y1 - (1 if (m2, d2) < (m1, d1) else 0)
        print(roll, age)
        if best_date is None or (y1, m1, d1) > best_date:
            best_date, best_roll = (y1, m1, d1), roll
    print(best_roll)


main()
