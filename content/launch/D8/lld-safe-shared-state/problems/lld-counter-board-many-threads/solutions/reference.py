boards = {}
for _ in range(int(input())):
    op, *a = input().split()
    if op == "board":
        boards = {name: 0 for name in a}
    elif op == "value":
        print(boards.get(a[0], -1))
    elif op == "take":
        print(boards.get(a[0], -1))
        if a[0] in boards:
            boards[a[0]] = 0
    elif op == "add":
        new = boards.get(a[0], 10**9) + int(a[1])
        if new > int(a[2]):
            print(-1)
        else:
            boards[a[0]] = new
            print(new)
    elif op == "race":
        got = min(int(a[1]), max(0, int(a[2]) - boards[a[0]]))
        boards[a[0]] += got
        print(got, a[1], boards[a[0]])
    elif op == "cross":
        new = boards[a[0]] + int(a[1])
        boards[a[0]] = 0
        print(new, new, 0)
    else:
        boards[a[0]] += 1
        boards[a[1]] += 1
        print("together")
