import sys


def main():
    data = sys.stdin.read().split()
    health = int(data[0])    # the starting health is already read
    hits = int(data[1])    # the number of hits is already read
    damage = int(data[2])    # the damage of one hit is already read
    rest = (health - hits) * damage  # viz: s1
    print(f"Health left: {rest}")  # viz: s2


main()
