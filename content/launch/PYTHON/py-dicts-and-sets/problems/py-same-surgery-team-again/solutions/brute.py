import sys


def main():
    lines = sys.stdin.read().split("\n")
    n = int(lines[0])
    seen = []
    answer = []
    different = 0
    for line in lines[1:n + 1]:
        p = line.split()
        row = (p[0], sorted({x for x in p[2:]}))
        same = seen.count(row)
        answer.append(same)
        if same == 0:
            different += 1
        seen.append(row)
    print(*answer)
    print(different)


main()
