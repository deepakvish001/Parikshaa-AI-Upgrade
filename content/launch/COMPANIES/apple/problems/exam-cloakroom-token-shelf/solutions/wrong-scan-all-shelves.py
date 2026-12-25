import sys


def main():
    data = sys.stdin.read().split()
    size, q = int(data[0]), int(data[1])
    at = 2
    shelf = {}
    for step in range(q):
        op, t = data[at], int(data[at + 1])
        at += 2
        for key in list(shelf):
            if shelf[key][0] <= t:
                del shelf[key]
        if op == "COUNT":
            print(len(shelf))
            continue
        token = int(data[at])
        at += 1
        if op == "PUT":
            bag, d = int(data[at]), int(data[at + 1])
            at += 2
            answer = "OK"
            if token not in shelf and len(shelf) == size:
                victim = min(shelf, key=lambda k: (shelf[k][0], shelf[k][1]))
                del shelf[victim]
                answer = "OUT " + str(victim)
            shelf[token] = [t + d, step, bag, d]
            print(answer)
        elif token not in shelf:
            print("NONE")
        elif op == "GET":
            entry = shelf[token]
            entry[0] = t + entry[3]
            entry[1] = step
            print(entry[2])
        else:
            print(shelf.pop(token)[2])


main()
