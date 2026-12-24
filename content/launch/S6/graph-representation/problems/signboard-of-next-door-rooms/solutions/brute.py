import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    pairs = list(zip(map(int, data[2::2]), map(int, data[3::2])))
    for room in range(1, n + 1):
        near = []
        for u, v in pairs:
            if u == room:
                near.append(v)
            if v == room:
                near.append(u)
        print(len(near), *sorted(near))


main()
