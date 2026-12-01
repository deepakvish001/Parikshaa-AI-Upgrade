import sys

# Slow: plays the road round by round. In each round it settles every touching
# east-west pair it sees, from left to right, then starts the next round. Correct,
# but one heavy west cart behind a long line of east carts removes only one cart
# per round, so the work grows like n * n.
data = sys.stdin.buffer.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
while True:
    b = []
    clash = False
    for v in a:
        if v < 0 and b and b[-1] > 0:
            clash = True
            top = b[-1]
            if top < -v:
                b.pop()
                b.append(v)
            elif top == -v:
                b.pop()
        else:
            b.append(v)
    a = b
    if not clash:
        break
print(len(a))
if a:
    print(" ".join(map(str, a)))
