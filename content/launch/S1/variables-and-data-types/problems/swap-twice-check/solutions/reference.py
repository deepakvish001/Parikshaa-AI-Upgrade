import sys


def main():
    data = sys.stdin.read().split()
    striker, non_striker = int(data[0]), int(data[1])   # viz: read
    print(striker, non_striker)                         # viz: before
    temp = striker
    striker = non_striker
    non_striker = temp                                  # viz: swap1
    print(striker, non_striker)                         # viz: after1
    temp = striker
    striker = non_striker
    non_striker = temp                                  # viz: swap2
    print(striker, non_striker)                         # viz: after2


main()
