def main():
    t = int(input())
    for _ in range(t):
        input()
        tickets = [int(x) for x in input().split()]
        days = [float(x) for x in input().split()]
        row = []
        for child, many in enumerate(tickets):
            row.extend([child] * many)
        print(" ".join(str(row[int(x * len(row))]) for x in days))


main()
