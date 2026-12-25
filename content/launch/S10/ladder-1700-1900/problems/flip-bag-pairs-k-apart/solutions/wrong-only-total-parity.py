import sys


def min_cost(n, k, belt, c):
    seen = [False] * n
    total = 0
    for start in range(n):
        if seen[start]:
            continue
        place, press, on, off = start, 0, 0, 0
        while not seen[place]:
            seen[place] = True
            if belt[place] == "D":
                press ^= 1
            if press:
                on += c[place]  # viz: press
            else:
                off += c[place]  # viz: leave
            place = (place + k) % n
        if belt.count("D") % 2:
            return -1
        total += min(on, off)
    return total


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    print(min_cost(n, k, data[2], [int(x) for x in data[3:]]))


main()
