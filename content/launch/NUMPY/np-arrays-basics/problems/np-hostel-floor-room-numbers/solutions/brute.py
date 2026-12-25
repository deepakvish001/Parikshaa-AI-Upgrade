def main():
    for _ in range(int(input())):
        first, last, step = map(int, input().split())
        rooms = []
        x = first
        while x <= last:
            rooms.append(x)
            x += step
        print(*([len(rooms)] + rooms))


main()
