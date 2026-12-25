import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    branch = data[2:2 + n]
    for b in range(1, n + 1):
        rooms = [[] for _ in range(b)]
        where = [0] * n

        def place(i):
            if i == n:
                return True
            for r in range(b):
                if len(rooms[r]) < k and branch[i] not in rooms[r]:
                    rooms[r].append(branch[i])
                    where[i] = r + 1
                    if place(i + 1):
                        return True
                    rooms[r].pop()
                if not rooms[r]:
                    break
            return False

        if place(0):
            print(b)
            print(*where)
            return


main()
