import sys


def main():
    data = sys.stdin.read().split()
    colours = data[2]
    red, blue = colours.count("R"), colours.count("B")
    if red == blue:
        print(0)
    else:
        print(colours.index("R" if red > blue else "B") + 1)


main()
