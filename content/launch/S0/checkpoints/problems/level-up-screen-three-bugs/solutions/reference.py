import sys


def main():
    data = sys.stdin.read().split()
    name = data[0]    # the player's name is already read
    level = int(data[1])    # the finished level is already read
    after = level + 1  # viz: s1
    print(f"Player: {name}")  # viz: s2
    print(f"Level: {level}")  # viz: s3
    print(f"Next level: {after}")  # viz: s4


main()
