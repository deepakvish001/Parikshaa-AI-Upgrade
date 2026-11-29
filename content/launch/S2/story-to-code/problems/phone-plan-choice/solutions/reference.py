import sys


def choose_plan(d, m, used):
    # Count only the days with data: the daily plan charges d for each of them.
    days = 0
    for i in range(len(used)):
        if used[i] == 1:
            days += 1  # viz: count
    daily = d * days  # viz: decide
    if daily < m:
        return daily, "DAILY"
    if m < daily:
        return m, "MONTHLY"
    return m, "SAME"


def main():
    data = sys.stdin.buffer.read().split()
    d = int(data[0])
    m = int(data[1])
    used = [int(x) for x in data[2:32]]
    cost, name = choose_plan(d, m, used)
    sys.stdout.write(str(cost) + " " + name + "\n")


main()
