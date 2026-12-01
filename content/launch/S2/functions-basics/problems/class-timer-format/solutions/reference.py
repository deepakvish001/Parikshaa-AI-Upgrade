import sys


def print_time(m):
    # A void function: it prints one line and returns nothing.
    hours = m // 60  # viz: hours
    minutes = m % 60  # viz: minutes
    if minutes < 10:
        print(f"{hours}:0{minutes}")  # viz: print-pad
    else:
        print(f"{hours}:{minutes}")  # viz: print


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    for k in range(1, t + 1):
        print_time(int(data[k]))


main()
