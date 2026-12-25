import sys


def final_lights(n, parent, lights, pressed):
    # parent[i] is the room that feeds room i, for i = 2..n. Room i is lights[i - 1].
    flips = [0] * (n + 1)
    for x in pressed:
        flips[x] ^= 1  # viz: press
    for room in range(2, n + 1):
        flips[room] ^= flips[parent[room]]  # viz: down
    result = []
    for room in range(1, n + 1):
        result.append("1" if int(lights[room - 1]) ^ flips[room] else "0")
    return "".join(result)


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    parent = [0, 0] + [int(x) for x in data[2:n + 1]]
    pressed = [int(x) for x in data[n + 2:n + 2 + q]]
    print(final_lights(n, parent, data[n + 1], pressed))


main()
