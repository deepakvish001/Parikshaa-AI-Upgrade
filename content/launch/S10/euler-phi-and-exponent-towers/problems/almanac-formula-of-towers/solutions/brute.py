import sys


def main():
    sys.setrecursionlimit(100000)
    data = sys.stdin.read().split()
    m = int(data[0])
    stack = []
    for token in data[2:]:
        if token in ("+", "*", "^"):
            y = stack.pop()
            x = stack.pop()
            stack.append((token, x, y))
        else:
            stack.append(int(token))
    capped = {}

    def size(node):
        if isinstance(node, int):
            return min(node, 64)
        key = id(node)
        if key not in capped:
            op, x, y = node
            p, q = size(x), size(y)
            if op == "+":
                v = p + q
            elif op == "*":
                v = p * q
            elif p == 1:
                v = 1
            else:
                v = 1
                for _ in range(q):
                    v *= p
                    if v >= 64:
                        break
            capped[key] = min(v, 64)
        return capped[key]

    known = {}

    def value(node, mod):
        if isinstance(node, int):
            return node % mod
        key = (id(node), mod)
        if key in known:
            return known[key]
        op, x, y = node
        if op == "+":
            v = (value(x, mod) + value(y, mod)) % mod
        elif op == "*":
            v = value(x, mod) * value(y, mod) % mod
        else:
            base = value(x, mod)
            e = size(y)
            if e < 64:
                v = pow(base, e, mod)
            else:
                seen = {}
                t, cur = 0, 1 % mod
                while cur not in seen:
                    seen[cur] = t
                    cur = cur * base % mod
                    t += 1
                start = seen[cur]
                period = t - start
                v = pow(base, start + (value(y, period) - start) % period, mod)
        known[key] = v
        return v

    print(value(stack[0], m))


main()
