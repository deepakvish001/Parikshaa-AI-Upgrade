import sys


def main():
    data = sys.stdin.read().split()
    item, p = data[0], int(data[1])              # viz: read
    print("+----------------+")
    print("| Chai Stall     |")
    print("+----------------+")                  # viz: box
    print("Item:\t" + item)                      # viz: item
    print("Total:\tRs. " + str(p) + "/-")        # viz: total
    print("\"Thank you, visit again!\"")         # viz: thanks


main()
