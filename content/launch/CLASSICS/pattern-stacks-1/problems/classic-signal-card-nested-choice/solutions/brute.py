import sys


def main():
    rule = sys.stdin.read().strip()
    while "?" in rule:
        mark = rule.rindex("?")
        pick = rule[mark + 1] if rule[mark - 1] == "T" else rule[mark + 3]
        rule = rule[: mark - 1] + pick + rule[mark + 4 :]
    print(rule)


main()
