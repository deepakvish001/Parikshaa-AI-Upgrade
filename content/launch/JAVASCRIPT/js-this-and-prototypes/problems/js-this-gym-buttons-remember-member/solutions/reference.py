import sys


def main():
    data = sys.stdin.read().split("\n")
    n, q = map(int, data[0].split())
    names = data[1:n + 1]
    total = [0] * n
    sets = [0] * n
    buttons = []

    def add(m, kg):
        total[m] += kg
        sets[m] += 1
        print(names[m], total[m], sets[m])

    for line in data[n + 1:n + 1 + q]:
        p = line.split()
        x = int(p[1]) - 1
        if p[0] == "1":
            buttons.append((x, int(p[2])))
            print("button", len(buttons))
        elif p[0] == "2":
            add(*buttons[x])
        elif p[0] == "3":
            names[x] = p[2]
            print("renamed")
        else:
            add(x, int(p[2]))


main()
