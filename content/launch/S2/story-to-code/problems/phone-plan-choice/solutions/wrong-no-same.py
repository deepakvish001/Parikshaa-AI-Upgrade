import sys


# Wrong: only two answers are possible here. When the two bills are equal,
# the else branch prints MONTHLY instead of SAME.
def choose_plan(d, m, used):
    days = 0
    for i in range(len(used)):
        if used[i] == 1:
            days += 1
    daily = d * days
    if daily < m:
        return daily, "DAILY"
    else:
        return m, "MONTHLY"


data = sys.stdin.buffer.read().split()
d, m = int(data[0]), int(data[1])
used = [int(x) for x in data[2:32]]
cost, name = choose_plan(d, m, used)
print(cost, name)
