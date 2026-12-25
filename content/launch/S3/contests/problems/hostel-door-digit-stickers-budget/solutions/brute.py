import sys


def main():
    data = sys.stdin.read().split()
    out = []
    for i in range(int(data[0])):
        room = int(data[1 + 2 * i])
        s = int(data[2 + 2 * i])
        done = 0
        while s >= len(str(room)):
            s -= len(str(room))
            room += 1
            done += 1
        out.append(f"{done} {s}")
    print("\n".join(out))


main()
