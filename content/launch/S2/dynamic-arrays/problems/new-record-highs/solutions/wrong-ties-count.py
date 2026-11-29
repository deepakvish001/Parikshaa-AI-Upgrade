import sys


# Wrong: uses >= instead of >, so a day that only EQUALS the record is counted as a new record.
def record_days(s):
    best = s[0]
    days = [1]
    for i in range(1, len(s)):
        if s[i] >= best:
            best = s[i]
            days.append(i + 1)
    return days


data = sys.stdin.buffer.read().split()
n = int(data[0])
s = [int(t) for t in data[1:1 + n]]
days = record_days(s)
print(len(days))
print(" ".join(map(str, days)))
