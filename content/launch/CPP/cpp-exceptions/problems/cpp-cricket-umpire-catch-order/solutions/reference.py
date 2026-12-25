import sys


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        code, v = int(data[1 + 2 * i]), int(data[2 + 2 * i])
        answers = [
            f"runs {v}",
            f"review: beyond the rope {v}",
            f"no ball: front foot {v}",
            f"rule: too many bouncers {v}",
            f"rule: field setting {v}",
            f"scoreboard: score board full {v}",
            f"rain: covers on {v}",
            f"other: dog on the pitch {v}",
            f"signal {v}",
            "unknown",
            "unknown",
        ]
        print(answers[code])


main()
