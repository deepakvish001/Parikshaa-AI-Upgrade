import sys


def main():
    h = int(sys.stdin.read().split()[0])   # viz: read
    print("   /\\")                         # viz: roof
    print("  /  \\")
    print(" /    \\")
    print("/______\\")                      # viz: base
    row = "| " + str(h) + "  |"             # viz: row
    print(row)                              # viz: print-row
    print("|______|")                       # viz: floor


main()
