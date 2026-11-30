import sys


def main():
    data = sys.stdin.read().split()
    name, roll, room = data[0], int(data[1]), int(data[2])   # viz: read
    print("Name: " + name)                                   # viz: name-line
    print("Roll: " + str(roll))                              # viz: roll-line
    print("Room: " + str(room))                              # viz: room-line


main()
