import sys


def main():
    data = sys.stdin.read().split()
    ring, n = data[0], int(data[1])
    strips = data[2:2 + n]
    double = ring + ring
    total = 0
    for i in range(n):
        for j in range(n):
            if i != j and len(strips[i]) + len(strips[j]) == len(ring):
                if strips[i] + strips[j] in double:
                    total += 1
    print(total)


main()
