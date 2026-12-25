import sys


def main():
    data = sys.stdin.read().split()
    a = data[0]    # the first team is already read
    b = data[1]    # the second team is already read
    x = int(data[2])    # the first team's goals are already read
    y = int(data[3])    # the second team's goals are already read
    total = x + y  # viz: s1
    print(f"{a} {x} - {y} {b}")  # viz: s2
    print(f"Total goals: {total}")  # viz: s3


main()
