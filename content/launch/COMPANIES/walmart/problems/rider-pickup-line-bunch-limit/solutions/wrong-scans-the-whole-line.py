import sys


def main():
    data = sys.stdin.read().split()
    q, c = int(data[0]), int(data[1])
    line = []
    newest = {}
    riders = 0
    bunches = 0
    out = []
    for x in data[2:]:
        g = int(x)
        if g == 0:
            out.append(line.pop(0)[0] if line else -1)
            continue
        riders += 1
        places = [i for i, person in enumerate(line) if person[1] == newest.get(g)]
        if places and len(places) < c:
            line.insert(places[-1] + 1, (riders, newest[g]))
        else:
            bunches += 1
            newest[g] = bunches
            line.append((riders, bunches))
    print(*out)


main()
