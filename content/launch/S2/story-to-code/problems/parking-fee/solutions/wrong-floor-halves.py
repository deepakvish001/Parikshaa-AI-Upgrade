import sys


# Wrong: counts only the FULL half hours after the first hour (extra // 30), so a car
# that stays 61 minutes pays 20 instead of 30. The rule says every started half hour counts.
def minutes_of(t):
    return int(t[0:2]) * 60 + int(t[3:5])


def fee_for(stay):
    if stay <= 60:
        return 20
    return 20 + 10 * ((stay - 60) // 30)


data = sys.stdin.read().split()
n = int(data[0])
enter = data[1:1 + n]
leave = data[1 + n:1 + 2 * n]
print(" ".join(str(fee_for(minutes_of(leave[i]) - minutes_of(enter[i]))) for i in range(n)))
