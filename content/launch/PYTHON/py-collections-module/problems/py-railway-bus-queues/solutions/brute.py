import sys


def main():
    lines = sys.stdin.read().split("\n")
    h, q = map(int, lines[0].split())
    queues = {}
    gone = []
    count = {}
    for line in lines[1:q + 1]:
        part = line.split()
        c = part[0]
        if c == "J":
            queues[part[1]] = queues.get(part[1], []) + [part[2]]
        elif c == "U":
            queues[part[1]] = [part[2]] + queues.get(part[1], [])
        elif c == "B":
            line_up = queues.get(part[1], [])
            k = int(part[2])
            left = line_up[:k]
            queues[part[1]] = line_up[k:]
            for name in left:
                gone.append(name)
                count[part[1]] = count.get(part[1], 0) + 1
            print(" ".join(left) if left else "-")
        elif c == "M":
            if part[1] != part[2]:
                queues[part[2]] = queues.get(part[2], []) + queues.get(part[1], [])
                queues[part[1]] = []
        elif c == "Q":
            print(len(queues.get(part[1], [])))
        elif c == "L":
            last = gone[len(gone) - h:] if h and len(gone) > h else (gone if h else [])
            print(" ".join(last) if last else "-")
        elif c == "T":
            if count:
                best = max(count.values())
                city = sorted(x for x in count if count[x] == best)[0]
                print(city, best)
            else:
                print("-")
        else:
            print(len([x for x in queues if queues[x]]))


main()
