import sys


def fewest_weights(weights, parcels):
    # Return the answer for every parcel.
    best = {}

    def place(i, total, used):
        if i == len(weights):
            if used < best.get(total, used + 1):
                best[total] = used
            return
        place(i + 1, total, used)
        place(i + 1, total + weights[i], used + 1)
        place(i + 1, total - weights[i], used + 1)

    place(0, 0, 0)
    answers = []
    for t in parcels:
        answers.append(best.get(t, -1))  # viz: ask
    return answers


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n = data[0]
    print(*fewest_weights(data[2:2 + n], data[2 + n:]))


main()
