import sys


def main():
    data = sys.stdin.read().split("\n")
    line = []
    for row in data[1:int(data[0]) + 1]:
        parts = row.split()
        cmd = parts[0]
        if cmd == "JOIN":
            line = line + [parts[1]] * int(parts[2])
            print(len(line))
        elif cmd == "SERVE":
            k = int(parts[1])
            if k > len(line):
                print("NOT ENOUGH")
            else:
                print(line[k - 1])
                line = line[k:]
        elif cmd == "QUIT":
            k = int(parts[1])
            if k > len(line):
                print("NOT ENOUGH")
            else:
                line = line[:len(line) - k]
                print(len(line))
        elif cmd == "TURN":
            line = line[::-1]
            print(line[0] if line else "EMPTY")
        else:
            if not line:
                print("EMPTY")
            else:
                n = 0
                while n < len(line) and line[n] == line[0]:
                    n += 1
                print(line[0], n)


main()
