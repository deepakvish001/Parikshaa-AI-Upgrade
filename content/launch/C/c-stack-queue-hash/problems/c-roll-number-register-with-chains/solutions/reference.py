import sys


def main():
    d = sys.stdin.read().split()
    m, q = int(d[0]), int(d[1])
    table = [[] for _ in range(m)]
    room = {}
    i = 2
    for _ in range(q):
        op, roll = d[i], int(d[i + 1])
        i += 2
        chain = table[roll % m]
        if op == "1":
            if roll in room:
                print("moved")
            else:
                chain.insert(0, roll)
                print("new")
            room[roll] = d[i]
            i += 1
        elif op == "2":
            print(room.get(roll, "absent"))
        elif op == "3":
            if roll in room:
                del room[roll]
                chain.remove(roll)
                print("removed")
            else:
                print("absent")
        else:
            print(*([roll % m, len(chain)] + chain[:5]))
    print(len(room), 0)


main()
