import sys


def main():
    shelf = int(sys.stdin.readline())                  # viz: read-shelf
    title = sys.stdin.readline().rstrip("\n")          # viz: read-title
    line = "Shelf " + str(shelf) + ": " + title        # viz: build
    print(line)                                        # viz: print


main()
