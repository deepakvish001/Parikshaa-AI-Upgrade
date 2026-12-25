import sys


def main():
    rows = sys.stdin.read().split("\n")
    held = {}
    count = {"1": 0, "2": 0}
    for row in rows[1:1 + int(rows[0])]:
        p = row.split()
        box, cmd = p[0], p[1]
        if cmd == "put":
            if box in held:
                print("full")
            else:
                held[box] = p[2]
                count[box] += 1
                print("ok")
        elif box not in held:
            print("empty")
        else:
            print(held[box])
            if cmd == "take":
                del held[box]
    print(count["1"], count["2"])


main()
