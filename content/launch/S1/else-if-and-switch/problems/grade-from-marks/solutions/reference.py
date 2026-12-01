import sys


def main():
    data = sys.stdin.read().split()
    m = int(data[0])            # viz: read
    if m >= 90:                 # viz: top
        grade = "A"             # viz: pick
    elif m >= 75:
        grade = "B"
    elif m >= 60:
        grade = "C"
    elif m >= 33:
        grade = "D"
    else:
        grade = "F"
    print(grade)                # viz: print


main()
