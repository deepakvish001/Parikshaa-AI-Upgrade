import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    seats = data[2:2 + n]
    i = 2 + n
    for _ in range(q):
        op, x = data[i], data[i + 1]
        i += 2
        if op == "T":
            seats = [s for s in seats if s != x]
        elif int(x) <= len(seats):
            del seats[int(x) - 1]
        print(len(seats), seats[0] if seats else -1)
    print("held", len(seats))
    print(" ".join(seats))


main()
