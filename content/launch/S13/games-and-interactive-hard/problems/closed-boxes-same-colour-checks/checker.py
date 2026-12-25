import sys


def no(reason):
    print(reason)
    sys.exit(1)


hidden = open(sys.argv[1]).read().split()[2]
out = open(sys.argv[3]).read().split()
if len(out) != 1 or not (out[0].isascii() and out[0].isdigit()) or len(out[0]) > 9:
    no("print one box number, or 0")
box = int(out[0])
if box > len(hidden):
    no("there is no such box")
red = hidden.count("R")
blue = len(hidden) - red
if red == blue:
    if box != 0:
        no("both colours are in equally many boxes, the answer is 0")
elif box == 0:
    no("one colour is in more boxes, 0 is wrong")
elif hidden[box - 1] != ("R" if red > blue else "B"):
    no("this box hides the rarer colour")
sys.exit(0)
