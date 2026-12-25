import re
import sys

data = sys.stdin.read().split("\n")


def move(found, d):
    total = int(found.group()[:2]) * 60 + int(found.group()[3:]) + d
    return "%02d:%02d" % divmod(total % 1440, 60)


for row in data[1:1 + int(data[0])]:
    d, note = row.split(" ", 1)
    print(re.sub(r"[0-9]{2}:[0-9]{2}", lambda f: move(f, int(d)), note))
