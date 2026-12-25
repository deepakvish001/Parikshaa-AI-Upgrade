import sys


# Write the function summarise(lines) here.
def summarise(lines):
    return []


def main():
    rows = sys.stdin.read().split("\n")
    print("\n".join(summarise(rows[1:int(rows[0]) + 1])))


main()
