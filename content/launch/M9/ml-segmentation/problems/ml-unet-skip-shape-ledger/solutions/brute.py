import sys


def layers(C, B, D, K, P, N):
    out, ch = [], C
    for i in range(D):
        for _ in range(2):
            out.append(("conv", K, P, ch, B * 2 ** i))
            ch = B * 2 ** i
        out.append(("pool", i))
    for _ in range(2):
        out.append(("conv", K, P, ch, B * 2 ** D))
        ch = B * 2 ** D
    for i in range(D - 1, -1, -1):
        out.append(("up", i, ch, ch // 2))
        ch = ch // 2 + B * 2 ** i
        out.append(("join", i, ch))
        for _ in range(2):
            out.append(("conv", K, P, ch, B * 2 ** i))
            ch = B * 2 ** i
    out.append(("conv", 1, 0, ch, N))
    return out


def push(side, net):
    skips, cut = {}, {}
    for layer in net:
        if layer[0] == "conv":
            side = side + 2 * layer[2] - layer[1] + 1
            if side < 1:
                return None
        elif layer[0] == "pool":
            if side % 2 == 1:
                return None
            skips[layer[1]] = side
            side //= 2
        elif layer[0] == "up":
            side *= 2
        else:
            cut[layer[1]] = (skips[layer[1]] - side) // 2
    return skips, cut, side


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    for q in range(data[0]):
        H, W, C, B, D, K, P, N = data[1 + 8 * q:9 + 8 * q]
        net = layers(C, B, D, K, P, N)
        while push(H, net) is None:
            H += 1
        while push(W, net) is None:
            W += 1
        a, b = push(H, net), push(W, net)
        joined = {x[1]: x[2] for x in net if x[0] == "join"}
        total = 0
        for x in net:
            if x[0] == "conv":
                total += x[1] * x[1] * x[3] * x[4] + x[4]
            if x[0] == "up":
                total += 4 * x[2] * x[3] + x[3]
        print(H, W)
        for i in range(D):
            print(a[0][i], b[0][i], a[1][i], b[1][i], joined[i])
        print(a[2], b[2], total)


main()
