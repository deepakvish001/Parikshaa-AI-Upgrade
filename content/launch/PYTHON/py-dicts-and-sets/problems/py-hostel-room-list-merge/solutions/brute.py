import sys


def main():
    words = sys.stdin.read().split()
    n, m = int(words[0]), int(words[1])
    rest = words[2:]
    pairs = [[rest[2 * i], int(rest[2 * i + 1])] for i in range(n + m)]
    result = [list(p) for p in pairs[:n]]
    for name, room in pairs[n:]:
        where = -1
        for i in range(len(result)):
            if result[i][0] == name:
                where = i
        if room == 0:
            if where >= 0:
                del result[where]
        elif where >= 0:
            result[where][1] = room
        else:
            result.append([name, room])
    if not result:
        print("nobody")
        return
    for name, room in result:
        print(name, room)
    done = []
    for _, room in result:
        if room not in done:
            done.append(room)
            print(f"{room}:", " ".join(a for a, b in result if b == room))


main()
