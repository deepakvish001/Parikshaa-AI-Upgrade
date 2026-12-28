import sys
import numpy as np


def look(x, sigma, W, b, c):
    """The network: the unit noise it sees in each row of x at level sigma."""
    return np.tanh(x @ W + b + sigma * c)


def three_walks(x, sigmas, noise, W, b, c):
    shaken, one, two = x, x, x
    calls = [0, 0, 0]
    for i in range(len(sigmas) - 1):
        now, after = sigmas[i], sigmas[i + 1]
        g = now ** 2 - after ** 2
        shaken = shaken - (now - after) * look(shaken, now, W, b, c)
        calls[0] += 1
        if after > 0:
            shaken = shaken + np.sqrt(g) * noise[i]

        h = after - now  # negative: the level falls
        one = one + h * look(one, now, W, b, c)
        calls[1] += 1

        first = look(two, now, W, b, c)
        trial = two + h * first
        calls[2] += 1
        if after > 0:
            second = look(trial, after, W, b, c)
            calls[2] += 1
            trial = two + h * (first + second) / 2
        two = trial
    return shaken, one, two, calls


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1

    def take(*shape):
        nonlocal at
        size = int(np.prod(shape))
        at += size
        return data[at - size:at].reshape(shape)

    for _ in range(int(data[0])):
        n, d, m = (int(v) for v in take(3))
        sigmas = take(m + 1)
        x, W, b, c = take(n, d), take(d, d), take(d), take(d)
        noise = take(m, n, d)
        *ends, calls = three_walks(x, sigmas, noise, W, b, c)
        for end in ends:
            for row in end:
                print(" ".join("%.6f" % v for v in row))
        print(*calls)


main()
