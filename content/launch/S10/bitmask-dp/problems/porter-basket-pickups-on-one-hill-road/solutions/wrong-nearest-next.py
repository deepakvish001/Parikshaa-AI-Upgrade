import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    k, cap, here, up, down = data[:5]
    loads = [data[5 + 3 * i : 8 + 3 * i] for i in range(k)]
    state = [0] * k
    weight = total = 0

    def cost(y):
        return (y - here) * up if y > here else (here - y) * down

    while any(s < 2 for s in state):
        options = []
        for i, (a, b, w) in enumerate(loads):
            if state[i] == 1:
                options.append((cost(b), i, b))
            elif state[i] == 0 and weight + w <= cap:
                options.append((cost(a), i, a))
        step, i, there = min(options)
        weight += loads[i][2] if state[i] == 0 else -loads[i][2]
        state[i] += 1
        total += step
        here = there
    print(total)


main()
