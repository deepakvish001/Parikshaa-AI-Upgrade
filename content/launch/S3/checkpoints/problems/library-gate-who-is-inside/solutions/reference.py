import sys


def still_inside(n, names):
    inside = set()
    for i in range(n):
        if names[i] in inside:
            inside.remove(names[i])  # viz: out
        else:
            inside.add(names[i])  # viz: in
    return sorted(inside)


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    inside = still_inside(n, data[1:1 + n])
    print(len(inside))
    if inside:
        print(" ".join(inside))


main()
