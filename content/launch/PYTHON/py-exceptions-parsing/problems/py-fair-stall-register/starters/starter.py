import sys


# Write the function load_register(rows) here.
def load_register(rows):
    return 0, []


def main():
    lines = sys.stdin.read().split("\n")
    rows = lines[1:int(lines[0]) + 1]
    total, problems = load_register(rows)
    for k, reason in problems:
        print(f"row {k}: {reason}")
    print("total", total)


main()
