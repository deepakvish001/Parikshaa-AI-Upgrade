class PasswordChecker:
    def __init__(self, least):
        self._least = least
        self._found = []

    def problems(self, password):
        found = self._found
        if len(password) < self._least:
            found.append("short")
        if not any(c.isdigit() for c in password):
            found.append("no-digit")
        return found

    def is_good(self, password):
        return not self.problems(password)


# ---- The program around your classes. ----
def main():
    pages = {}
    for _ in range(int(input())):
        command, name, word = input().split()
        if command == "page":
            pages[name] = PasswordChecker(int(word))
        elif command == "check":
            found = pages[name].problems(word)
            print(" ".join(found) or "-")
            found.append("seen")
        else:
            print("yes" if pages[name].is_good(word) else "no")


main()
