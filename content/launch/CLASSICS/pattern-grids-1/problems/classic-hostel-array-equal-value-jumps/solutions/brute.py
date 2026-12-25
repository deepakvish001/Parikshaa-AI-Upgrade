import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    tag = data[1:1 + n]
    moves = [0] + [n * 2] * (n - 1)
    changed = True
    while changed:
        changed = False
        for i in range(n):
            for j in range(n):
                if (abs(i - j) == 1 or (i != j and tag[i] == tag[j])) and moves[i] + 1 < moves[j]:
                    moves[j] = moves[i] + 1
                    changed = True
    print(moves[n - 1])


main()
