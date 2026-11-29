import sys


# Wrong: takes the digits with x % 10 in a "while x > 0" loop. For x = 0 the loop
# never runs, so 0 is printed as an empty line.
def with_commas(x):
    neg = x < 0
    x = abs(x)
    r = ""
    count = 0
    while x > 0:
        if count > 0 and count % 3 == 0:
            r = "," + r
        r = str(x % 10) + r
        x //= 10
        count += 1
    return ("-" if neg else "") + r


data = sys.stdin.read().split()
t = int(data[0])
sys.stdout.write("\n".join(with_commas(int(data[1 + k])) for k in range(t)) + "\n")
