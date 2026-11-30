import sys


def main():
    f, c = map(int, sys.stdin.readline().split())    # viz: numbers
    name = sys.stdin.readline().rstrip("\r\n")       # viz: name
    village = sys.stdin.readline().split()[0]        # viz: village
    print("Card " + str(c))                          # viz: card
    print("Head: " + name + ", " + village)          # viz: head
    print("Members: " + str(f))                      # viz: members


main()
