import sys


def grade(text, log):
    # TODO: your code here
    return ""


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
