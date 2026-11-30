import sys


# Wrong: counts digits with "while n > 0", so for n = 0 the loop never runs and the
# count is 0, but 0 is written with one digit.
def digit_info(n):
    count, total = 0, 0
    while n > 0:
        total += n % 10
        count += 1
        n //= 10
    return str(count) + " " + str(total)


data = sys.stdin.read().split()
t = int(data[0])
sys.stdout.write("\n".join(digit_info(int(data[1 + k])) for k in range(t)) + "\n")
