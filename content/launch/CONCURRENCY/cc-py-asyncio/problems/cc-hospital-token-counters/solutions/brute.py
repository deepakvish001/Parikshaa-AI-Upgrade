def main():
    d, p = map(int, input().split())
    boards = list(map(int, input().split()))
    tokens = []
    used = set()
    for _ in range(p):
        dept = int(input().split()[0]) - 1
        used.add(dept)
        boards[dept] += 1
        tokens.append(boards[dept])
    print(" ".join(map(str, tokens)) or "-")
    print(*boards)
    print(len(used))


main()
