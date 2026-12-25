import sys


def main():
    lines = sys.stdin.read().split("\n")
    for row in lines[1:1 + int(lines[0])]:
        parts = row.split()
        s, limit, scripts = int(parts[0]), int(parts[1]), parts[2:]
        log = []
        total = 0
        failed = None
        for step in range(1, s + 1):
            word = scripts[step - 1] + "o" * limit
            take = 0
            while True:
                letter = word[take]
                take += 1
                total += 1
                log += [f"o{step}", f"c{step}"]
                if letter == "o":
                    break
                if letter == "x" or take == limit:
                    reason = {"g": "glitch", "j": "jam", "b": "glitch", "x": "broken"}[letter]
                    failed = (step, take, reason, 1 if letter == "b" else 0)
                    break
            if failed:
                log += [f"u{i}" for i in range(step - 1, 0, -1)]
                break
        print(" ".join(log))
        if failed:
            print("FAILED step=%d tries=%d reason=%s extra=%d" % failed)
        else:
            print(f"DONE takes={total}")


main()
