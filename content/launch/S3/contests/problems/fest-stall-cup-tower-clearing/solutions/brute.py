import sys


def main():
    data = sys.stdin.read().split()
    tower = []
    for x in data[1:]:
        v = int(x)
        tower.append(v)
        same = 0
        while same < len(tower) and tower[len(tower) - 1 - same] == v:
            same += 1
        if same >= v:
            del tower[len(tower) - v:]
    print(len(tower))
    if tower:
        print(*tower)


main()
