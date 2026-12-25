import sys


def still_inside(n, names):
    inside = {}
    for i in range(n):
        if names[i] in inside:
            del inside[names[i]]  # viz: out
        else:
            inside[names[i]] = 1  # viz: in
    return list(inside)


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    inside = still_inside(n, data[1:1 + n])
    print(len(inside))
    if inside:
        print(" ".join(inside))


main()
