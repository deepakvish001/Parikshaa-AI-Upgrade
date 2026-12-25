def main():
    flags = {"A": [False] * 81, "B": [False] * 81}
    for _ in range(int(input())):
        p = input().split()
        op, row = p[0], flags[p[1]]
        booked = [n for n in range(1, 81) if row[n]]
        if op == "len":
            print(len(booked))
        elif op == "all":
            print(" ".join(map(str, booked)) if booked else "empty")
        elif op == "get":
            i = int(p[2])
            count = len(booked)
            if i < 0:
                i += count
            print(booked[i] if 0 <= i < count else "none")
        else:
            b = int(p[2])
            if op == "has":
                print("yes" if row[b] else "no")
            elif op == "book":
                print("no" if row[b] else "yes")
                row[b] = True
            else:
                print("yes" if row[b] else "no")
                row[b] = False


main()
