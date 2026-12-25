import sys


def main():
    data = sys.stdin.read().split()
    out = []
    for c in range(int(data[0])):
        m, v, w = (int(x) for x in data[3 * c + 1:3 * c + 4])
        k, mark = 1, v
        while mark > w and m - mark > w:
            k += 1
            mark = (mark + v) % m
        out.append(f"{k} {mark}")
    print("\n".join(out))


main()
