def main():
    p1, p2, q = map(int, input().split())
    home = [p1, p2]
    wait = [[], []]
    for _ in range(q):
        a = input().split()
        s = int(a[1]) - 1
        if a[0] == "1":
            wait[s].append(int(a[2]))
        elif wait[s]:
            best = min(wait[s], key=lambda x: (abs(x - home[s]), x))
            wait[s].remove(best)
            print(best)
        else:
            print(-1000000)


main()
