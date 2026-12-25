import sys

def main():
    lines = sys.stdin.read().split("\n")
    q = int(lines[0])
    titles = []
    lists = []
    total = 0
    for k in range(1, q + 1):
        p = lines[k].split()
        if p[0] == "N":
            titles.append(p[1])
            lists.append([])
        elif p[0] == "J":
            group = lists[int(p[1]) - 1]
            if group.count(p[2]):
                print(0)
            else:
                total += 1
                group.append(p[2])
                print(total)
        elif p[0] == "L":
            i = int(p[1]) - 1
            print(titles[i] + ": " + (" ".join(lists[i]) or "-"))
        else:
            print(total)
    print(total)

main()
