import sys
import cmath


def run(steps, x):
    tiny = 1e-30
    z = complex(x, tiny)
    for name, c in steps:
        if name == "add":
            z = z + c
        elif name == "scale":
            z = complex(z.real * c, z.imag * c)
        elif name == "power":
            out = complex(1.0, 0.0)
            for _ in range(int(c)):
                out = out * z
            z = out
        elif name == "exp":
            z = cmath.exp(z)
        elif name == "log":
            z = cmath.log(z)
        else:
            z = cmath.tanh(z)
    return z.real, z.imag / tiny


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        k, m = int(data[at]), int(data[at + 1])
        at += 2
        steps = []
        for _ in range(k):
            steps.append((data[at], float(data[at + 1])))
            at += 2
        pairs = [run(steps, float(w)) for w in data[at:at + m]]
        at += m
        print(" ".join("%.9f" % p[0] for p in pairs))
        print(" ".join("%.9f" % p[1] for p in pairs))


main()
