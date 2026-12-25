import sys


def main():
    data = sys.stdin.read().split()
    m = int(data[0])    # the minutes are already read
    s = int(data[1])    # the seconds are already read
    total = m * 100 + s  # viz: s1
    print(f"{m} min {s} sec = {total} sec")  # viz: s2


main()
