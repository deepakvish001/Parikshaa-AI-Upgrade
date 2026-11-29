import sys


def choose_plan(d, m, used):
    # Return (cost, name): the cheaper plan's cost and "DAILY", "MONTHLY" or "SAME".
    # TODO: your code here
    return 0, "SAME"


def main():
    data = sys.stdin.buffer.read().split()
    d = int(data[0])
    m = int(data[1])
    used = [int(x) for x in data[2:32]]
    cost, name = choose_plan(d, m, used)
    sys.stdout.write(str(cost) + " " + name + "\n")


main()
