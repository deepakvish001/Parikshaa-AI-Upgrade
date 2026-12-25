import sys


def main():
    data = sys.stdin.read().split()
    name = data[0]    # the singer's name is already read
    seat = int(data[1])    # the seat number is already read
    print("MUSIC NIGHT")  # viz: s1
    print(f"Singer: {name}")  # viz: s2
    print(f"Seat: {seat}")  # viz: s3


main()
