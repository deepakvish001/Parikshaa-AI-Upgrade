import sys


def positive_only(fn):
    def wrapper(*args, **kwargs):
        result = fn(*args, **kwargs)
        for value in list(args) + list(kwargs.values()):
            if type(value) is not int or value <= 0:
                raise ValueError("bad argument")
        return result
    return wrapper


ran = 0
loans = {}


@positive_only
def issue(member, book):
    global ran
    ran += 1
    loans[book] = member
    return f"issued {book} to {member}"


@positive_only
def renew(member, book, days=7):
    global ran
    ran += 1
    return f"renewed {book} for {member} by {days}"


def value_of(text):
    if text in ("True", "False"):
        return text == "True"
    for kind in (int, float):
        try:
            return kind(text)
        except ValueError:
            pass
    return text


def main():
    lines = sys.stdin.read().split("\n")
    for line in lines[1:int(lines[0]) + 1]:
        words = line.split()
        args, kwargs = [], {}
        for word in words[1:]:
            if "=" in word:
                name, text = word.split("=")
                kwargs[name] = value_of(text)
            else:
                args.append(value_of(word))
        call = issue if words[0] == "issue" else renew
        try:
            print(call(*args, **kwargs))
        except ValueError:
            print("rejected")
    print(f"ran {ran} out {len(loans)}")


main()
