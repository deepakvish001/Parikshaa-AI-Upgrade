def main():
    waiting = []
    for _ in range(int(input())):
        p = input().split()
        if p[0] == "add":
            no, late, riders = int(p[1]), int(p[2]), int(p[3])
            waiting.append((1000 - late, 1000 - riders, no))
            print("ok")
        elif not waiting:
            print("none")
        elif p[0] == "list":
            rest = list(waiting)
            order = []
            while rest:
                best = rest[0]
                for r in rest:
                    if r < best:
                        best = r
                rest.remove(best)
                order.append(best[2])
            print(*order)
        else:
            best = waiting[0]
            for r in waiting:
                if (r > best) if p[0] == "last" else (r < best):
                    best = r
            print(best[2])
            if p[0] == "go":
                waiting.remove(best)


main()
