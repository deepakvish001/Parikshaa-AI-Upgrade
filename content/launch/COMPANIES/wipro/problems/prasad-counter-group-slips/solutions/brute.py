import sys


def main():
    data = sys.stdin.read().split()
    q, k = int(data[0]), int(data[1])
    line = []
    at, person = 2, 0
    for _ in range(q):
        if data[at] == "J":
            g = data[at + 1]
            at += 2
            person += 1
            same = [slip for slip in line if slip[0] == g]
            if same and same[-1][1] < k:
                same[-1][1] += 1
                same[-1][2].append(person)
            else:
                line.append([g, 1, [person]])
        else:
            at += 1
            if not line:
                print(-1)
                continue
            print(line[0][2].pop(0))
            if not line[0][2]:
                line.pop(0)


main()
