import sys

# Brute force: for every card, look back to see if it is the first time we meet it; if so, count it in the whole list.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
for _ in range(t):
    n = int(data[pos])
    cards = [int(x) for x in data[pos + 1:pos + 1 + n]]
    pos += 1 + n
    repeated = 0
    for i in range(n):
        first_time = True
        for j in range(i):
            if cards[j] == cards[i]:
                first_time = False
        if first_time:
            times = 0
            for j in range(n):
                if cards[j] == cards[i]:
                    times += 1
            if times >= 2:
                repeated += 1
    print(repeated)
