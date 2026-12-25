import sys


def main():
    data = iter(sys.stdin.read().split())
    n, w, q = (int(next(data)) for _ in range(3))
    people = []
    waiting = []
    for _ in range(q):
        command = next(data)
        if command == "BOOK":
            name, senior = next(data), int(next(data))
            taken = {p[2] for p in people if p[1] == "C"}
            seat = 1
            while seat in taken:
                seat += 1
            number = len(people) + 1
            if seat <= n:
                people.append([name, "C", seat, senior])
                print("CONFIRMED", number, seat)
            elif len(waiting) < w:
                people.append([name, "W", 0, senior])
                waiting.append(number)
                waiting.sort(key=lambda i: (-people[i - 1][3], i))
                print("WAITING", number, waiting.index(number) + 1)
            else:
                print("SOLD OUT")
        elif command == "REPORT":
            print(*[sum(1 for p in people if p[1] == x) for x in "CWX"])
        elif command == "AT":
            k = int(next(data))
            if k <= len(waiting):
                print(waiting[k - 1], people[waiting[k - 1] - 1][0])
            else:
                print("NOBODY")
        else:
            number = int(next(data))
            if number > len(people):
                print("NOT FOUND")
                continue
            person = people[number - 1]
            if command == "STATUS":
                if person[1] == "C":
                    print("CONFIRMED", person[2])
                elif person[1] == "W":
                    print("WAITING", waiting.index(number) + 1)
                else:
                    print("CANCELLED")
            elif person[1] == "X":
                print("ALREADY CANCELLED")
            else:
                before = person[1]
                person[1] = "X"
                if before == "W":
                    waiting.remove(number)
                    print("CANCELLED", number)
                elif waiting:
                    first = waiting.pop(0)
                    people[first - 1][1] = "C"
                    people[first - 1][2] = person[2]
                    print("CANCELLED", number, "MOVED", first, person[2])
                else:
                    print("CANCELLED", number)


main()
