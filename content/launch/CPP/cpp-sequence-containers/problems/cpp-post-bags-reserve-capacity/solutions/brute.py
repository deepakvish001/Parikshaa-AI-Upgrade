def main():
    room, q = map(int, input().split())
    stamps = []
    for _ in range(q):
        t = list(map(int, input().split()))
        if t[0] == 1:
            stamps.append(t[1])
        elif t[0] == 3:
            stamps = stamps[:-1]
        else:
            i = (t[1] - 1) * room + t[2] - 1
            print(stamps[i] if t[2] <= room and i < len(stamps) else -1)
    print((len(stamps) + room - 1) // room, len(stamps))
    print(0, 0, sum(stamps))


main()
