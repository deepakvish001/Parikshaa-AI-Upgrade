import sys


def main():
    data = sys.stdin.read().split()
    roll, name, marks = int(data[0]), data[1], int(data[2])                     # viz: read
    header = "| Roll | Name | Marks |"                                          # viz: header
    row = "| " + str(roll) + " | " + name + " | " + str(marks) + " |"           # viz: row
    print(header)
    print(row)                                                                  # viz: print


main()
