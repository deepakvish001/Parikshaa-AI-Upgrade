import sys


def number(word):
    return word.isdigit()


items = sys.stdin.read().split()
minutes = []
reason = "end"
i = 0
while i < len(items):
    if not number(items[i]):
        reason = "junk"
        break
    if i + 1 == len(items) or not number(items[i + 1]):
        reason = "half"
        break
    minutes.append(int(items[i + 1]))
    i += 2
total = sum(minutes)
average = total / len(minutes) if minutes else 0.0
print("entries=%d total=%d average=%.2f stop=%s" % (len(minutes), total, average, reason))
