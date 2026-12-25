import sys


def main():
    data = sys.stdin.read().split()
    left = {}
    right = {}
    root = 0
    alive = 0
    for t in range(int(data[0])):
        op = data[1 + 2 * t]
        x = int(data[2 + 2 * t])
        parent = None
        side = None
        cur = root
        level = 1
        while cur and cur != x:
            parent = cur
            side = left if x < cur else right
            cur = side.get(cur, 0)
            level += 1
        res = 0
        if op == "add":
            if not cur:
                res = 1
                alive += 1
                if parent is None:
                    root = x
                else:
                    side[parent] = x
        elif op == "depth":
            res = level if cur else 0
        elif cur:
            stack = [x]
            while stack:
                v = stack.pop()
                res += 1
                for d in (left, right):
                    c = d.pop(v, 0)
                    if c:
                        stack.append(c)
            alive -= res
            if parent is None:
                root = 0
            else:
                del side[parent]
        print(res, alive)


main()
