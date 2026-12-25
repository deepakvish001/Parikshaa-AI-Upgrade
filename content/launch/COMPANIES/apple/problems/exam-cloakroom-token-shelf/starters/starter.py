import sys
import heapq


class Cloakroom:
    # your fields here

    def clean(self, t):
        pass

    def store(self, t, token, bag, d):
        pass

    def put(self, t, token, bag, d):
        # Return "OK" or "OUT x".
        # TODO: your code here
        return "OK"

    def get(self, t, token):
        # Return the bag number as text, or "NONE".
        # TODO: your code here
        return "NONE"

    def take(self, t, token):
        # Return the bag number as text, or "NONE".
        # TODO: your code here
        return "NONE"

    def count(self, t):
        # TODO: your code here
        return 0


def main():
    data = sys.stdin.read().split()
    size, q = int(data[0]), int(data[1])
    room = Cloakroom(size)
    out = []
    at = 2
    for _ in range(q):
        op, t = data[at], int(data[at + 1])
        at += 2
        if op == "COUNT":
            out.append(str(room.count(t)))
        elif op == "PUT":
            out.append(room.put(t, int(data[at]), int(data[at + 1]), int(data[at + 2])))
            at += 3
        else:
            method = room.get if op == "GET" else room.take
            out.append(method(t, int(data[at])))
            at += 1
    print("\n".join(out))


main()
