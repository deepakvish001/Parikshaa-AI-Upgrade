import sys

names = {"busy": "LineBusy", "down": "LineDown", "address": "BadAddress"}
covers = {"busy": ["busy"], "down": ["down"], "line": ["busy", "down"]}
words = iter(sys.stdin.read().split())


def run(depth, layers, script, used):
    if depth == len(layers):
        used[0] += 1
        outcome = script[used[0] - 1] if used[0] <= len(script) else "ok"
        return outcome, used[0]
    times, on = layers[depth]
    left = times
    while True:
        outcome, number = run(depth + 1, layers, script, used)
        left -= 1
        if outcome not in covers[on] or left == 0:
            return outcome, number


for job in range(1, int(next(words)) + 1):
    layers = []
    for _ in range(int(next(words))):
        t = int(next(words))
        layers.append((t, next(words)))
    script = [next(words) for _ in range(int(next(words)))]
    sends = int(next(words))
    town = next(words)
    used = [0]
    for i in range(1, sends + 1):
        outcome, number = run(0, layers, script, used)
        if outcome == "ok":
            print(job, "send ok", town + ":w" + str(i), used[0])
        else:
            print(job, "send", names[outcome], number, used[0])
    print("Send one telegram.")
