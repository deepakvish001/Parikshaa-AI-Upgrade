import sys


log = []


def powerplay(fn):
    def wrapper(runs):
        log.append("in P")
        value = fn(runs) * 2
        log.append(f"out P {value}")
        return value
    return wrapper


def penalty(fn):
    def wrapper(runs):
        log.append("in F")
        value = fn(runs)
        if value > 5:
            value -= 5
        elif value < 5:
            value = 0
        log.append(f"out F {value}")
        return value
    return wrapper


RULES = {"P": powerplay, "F": penalty}


def bat(runs):
    log.append(f"bat {runs}")
    return runs


def main():
    lines = sys.stdin.read().split("\n")
    total = 0
    for line in lines[1:int(lines[0]) + 1]:
        word, runs = line.split()
        play = bat
        for letter in reversed(word):
            play = RULES[letter](play)
        log.clear()
        total += play(int(runs))
        print(", ".join(log))
    print("total", total)


main()
