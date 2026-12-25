def main():
    q = int(input())
    shelf = None
    waiting = None
    for _ in range(q):
        p = input().split()
        if p[0] == "B":
            print("nobody" if waiting is None else "sleeps again")
        elif p[0] == "P":
            if shelf is not None:
                waiting = ("P", p[1])
                print("waits")
            else:
                shelf = p[1]
                line = "put " + p[1]
                if waiting is not None:
                    line += ", then took " + shelf
                    shelf = None
                    waiting = None
                print(line)
        else:
            if shelf is None:
                waiting = ("T", None)
                print("waits")
            else:
                line = "took " + shelf
                shelf = None
                if waiting is not None:
                    shelf = waiting[1]
                    line += ", then put " + shelf
                    waiting = None
                print(line)


main()
