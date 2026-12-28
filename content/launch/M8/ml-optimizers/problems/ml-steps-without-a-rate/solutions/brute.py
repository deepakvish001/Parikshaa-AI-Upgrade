import sys


def train(w, grads, rho, a, b):
    final, walked = [], []
    for i, place in enumerate(w):
        squares = moves = far = 0.0
        for row in grads:
            g = row[i]
            squares = rho * squares + (1 - rho) * g * g
            move = -g * ((moves + a) / (squares + b)) ** 0.5
            moves = rho * moves + (1 - rho) * move * move
            place += move
            far += abs(move)
        final.append(place)
        walked.append(far)
    return final, walked


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        d, R, rep = (int(x) for x in data[at:at + 3])
        rho, a, b = (float(x) for x in data[at + 3:at + 6])
        at += 6
        w = [float(x) for x in data[at:at + d]]
        at += d
        rows = []
        for _ in range(R):
            rows.append([float(x) for x in data[at:at + d]])
            at += d
        for part in train(w, rows * rep, rho, a, b):
            print(" ".join("%.7f" % x for x in part))


main()
