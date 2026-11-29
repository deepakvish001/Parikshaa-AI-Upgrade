import sys


def main():
    data = sys.stdin.read().split()
    name = data[0]                  # viz: read
    f = int(data[1])
    print("Student: " + name)       # viz: label
    print("Fee: Rs. " + str(f))     # viz: fee


main()
