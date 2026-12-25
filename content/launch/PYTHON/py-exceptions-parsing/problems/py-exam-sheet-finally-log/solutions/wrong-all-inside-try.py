import sys


def grade(text, log):
    try:
        log.append("try")
        mark = int(text)
        if mark < 0:
            raise ValueError("negative")
        if mark == 0:
            return "absent"
        if mark > 100:
            raise ValueError("too big")
    except ValueError:
        log.append("except")
        return "redo"
    else:
        log.append("else")
        if mark > 100:
            raise ValueError("too big")
        return "pass" if mark >= 35 else "fail"
    finally:
        log.append("finally")


def main():
    rows = sys.stdin.read().split("\n")
    for i in range(int(rows[0])):
        log = []
        try:
            result = grade(rows[i + 1], log)
        except ValueError:
            log.append("caught")
            result = "rejected"
        print(result + ": " + " ".join(log))


main()
