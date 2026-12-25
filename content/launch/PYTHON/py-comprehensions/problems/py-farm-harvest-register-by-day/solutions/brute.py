def main():
    r = int(input())
    rows = [input().split()[1:] for _ in range(r)]
    days = 0
    for row in rows:
        if len(row) > days:
            days = len(row)
    print("days", days)
    for d in range(days):
        line = []
        for row in rows:
            if d < len(row):
                line.append(row[d])
        print(" ".join(line))


main()
