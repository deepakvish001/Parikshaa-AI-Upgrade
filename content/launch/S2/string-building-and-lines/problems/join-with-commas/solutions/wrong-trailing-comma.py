import sys


# Wrong: adds ", " after EVERY value, the last one too, so the line ends with ", ".
def join_with_commas(values):
    r = ""
    for v in values:
        r += str(v) + ", "
    return r


data = sys.stdin.read().split()
n = int(data[0])
values = [int(x) for x in data[1:1 + n]]
sys.stdout.write(join_with_commas(values) + "\n")
