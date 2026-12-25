import sys


def main():
    data = sys.stdin.read().split()
    name = data[0]    # the player's name is already read
    level = int(data[1])    # the finished level is already read
    # this runs, but gives a Wrong Answer: find and fix the 3 bugs
    after = level
    print(f"DEBUG {name}")
    print(f"Player: {name}")
    print(f"Levl: {level}")
    print(f"Next level: {after}")


main()
