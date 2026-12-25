import sys


def main():
    data = sys.stdin.read().split()
    bags = []
    for i in range(int(data[0])):
        op, x = data[1 + 2 * i], int(data[2 + 2 * i])
        if op == "A":
            bags = bags + [x]
            continue
        hit = -1
        for j in range(len(bags)):
            if (op == "D" and bags[j] == x) or (op == "W" and j == x - 1):
                hit = j
                break
        if op == "D":
            print("yes" if hit >= 0 else "no")
        else:
            print(bags[hit] if hit >= 0 else -1)
        if hit >= 0:
            bags = bags[:hit] + bags[hit + 1:]
    print(" ".join(map(str, bags)) if bags else "empty")


main()
