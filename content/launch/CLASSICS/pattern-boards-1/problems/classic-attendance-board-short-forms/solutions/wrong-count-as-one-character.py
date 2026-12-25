import sys


def short_forms(word):
    # Return every short form, keeping a letter before hiding it.
    forms = []

    def go(i, form, run):
        count = chr(48 + run) if run else ""
        if i == len(word):
            forms.append(form + count)  # viz: done
            return
        go(i + 1, form + count + word[i], 0)  # viz: keep
        go(i + 1, form, run + 1)

    go(0, "", 0)
    return forms


def main():
    word = sys.stdin.readline().strip()
    print("\n".join(short_forms(word)))


main()
