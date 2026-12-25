import sys


def main():
    data = sys.stdin.read().split("\n")
    n, q = map(int, data[0].split())
    post = [0] * (n + 1)
    call = 0
    last = 0
    buddy = {}
    for t in range(1, q + 1):
        w = data[t].split()
        op = w[0]
        res = 0
        if op == "join":
            last += 1
            post[int(w[1])] = last
            res = last
        elif op == "leave":
            post[int(w[1])] = 0
        elif op == "pair":
            a, b = post[int(w[1])], post[int(w[2])]
            if a and b:
                for x in (a, b):
                    old = buddy.pop(x, 0)
                    if old:
                        buddy.pop(old, None)
                buddy[a] = b
                buddy[b] = a
                res = 1
        elif op == "ask":
            b = buddy.get(post[int(w[1])], 0)
            if b and (b == call or b in post):
                res = b
        elif op == "hold":
            call = post[int(w[1])]
            res = call
        else:
            call = 0
        alive = set(post)
        alive.add(call)
        alive.discard(0)
        print(res, len(alive))


main()
