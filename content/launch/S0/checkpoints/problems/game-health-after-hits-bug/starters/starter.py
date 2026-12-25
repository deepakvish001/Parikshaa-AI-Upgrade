import sys


def main():
    data = sys.stdin.read().split()
    health = int(data[0])    # the starting health is already read
    hits = int(data[1])    # the number of hits is already read
    damage = int(data[2])    # the damage of one hit is already read
    # this runs, but gives a Wrong Answer: find and fix the bug
    rest = (health - hits) * damage
    print(f"Health left: {rest}")


main()
