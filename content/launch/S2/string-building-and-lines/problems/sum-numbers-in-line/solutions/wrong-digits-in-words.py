import re
import sys


# Wrong: picks up every run of digits in the line, also the ones inside words, so "b12"
# adds 12 and "4g" adds 4, but those words are not numbers.
def line_total(line):
    return sum(int(x) for x in re.findall(r"[0-9]+", line))


lines = sys.stdin.read().split("\n")
t = int(lines[0])
sys.stdout.write("\n".join(str(line_total(lines[1 + k])) for k in range(t)) + "\n")
