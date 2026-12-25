import sys


def main():
    lines = sys.stdin.read().split("\n")
    room, q = map(int, lines[0].split())
    bags = []
    total = 0
    count = 0
    for line in lines[1:q + 1]:
        t = list(map(int, line.split()))
        if t[0] == 1:
            if not bags or len(bags[-1]) == room:
                bags.append([])
            bags[-1].append(t[1])
            total += t[1]
            count += 1
        elif t[0] == 3:
            if bags:
                total -= bags[-1].pop()
                count -= 1
                if not bags[-1]:
                    bags.pop()
        else:
            b, k = t[1], t[2]
            ok = b <= len(bags) and k <= len(bags[b - 1])
            print(bags[b - 1][k - 1] if ok else -1)
    print(len(bags), count)
    print(0, 0, total)


main()
