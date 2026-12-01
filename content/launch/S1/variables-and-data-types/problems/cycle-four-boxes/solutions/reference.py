import sys


def main():
    data = sys.stdin.read().split()
    shelf1, shelf2, shelf3, shelf4 = int(data[0]), int(data[1]), int(data[2]), int(data[3])   # viz: read
    temp = shelf4        # viz: save
    shelf4 = shelf3      # viz: move4
    shelf3 = shelf2
    shelf2 = shelf1      # viz: move2
    shelf1 = temp        # viz: back
    print(shelf1, shelf2, shelf3, shelf4)   # viz: print


main()
