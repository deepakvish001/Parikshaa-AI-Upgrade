import sys


# Wrong: prints the minutes as they are, so 65 becomes "1:5" instead of "1:05".
def print_time(m):
    hours = m // 60
    minutes = m % 60
    print(f"{hours}:{minutes}")


data = sys.stdin.read().split()
t = int(data[0])
for k in range(1, t + 1):
    print_time(int(data[k]))
