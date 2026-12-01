import sys

# Plainly correct: mark every seat on the chart, then list the 2 seats that are not marked.
data = sys.stdin.read().split()
n = int(data[0])
on_chart = set(int(x) for x in data[1:n - 1])
lost = [k for k in range(1, n + 1) if k not in on_chart]
print(lost[0], lost[1])
