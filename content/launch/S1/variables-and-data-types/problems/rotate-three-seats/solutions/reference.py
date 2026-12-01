import sys


def main():
    data = sys.stdin.read().split()
    seat1, seat2, seat3 = int(data[0]), int(data[1]), int(data[2])   # viz: read
    temp = seat1                                                      # viz: save
    seat1 = seat2                                                     # viz: shift1
    seat2 = seat3                                                     # viz: shift2
    seat3 = temp                                                      # viz: restore
    print(seat1, seat2, seat3)                                        # viz: print


main()
