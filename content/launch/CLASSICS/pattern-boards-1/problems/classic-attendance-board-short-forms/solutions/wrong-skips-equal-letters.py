import sys


def short_forms(word):
    # Return every short form, keeping a letter before hiding it.
    forms = []

    def go(i, form, run):
        count = str(run) if run else ""
        if i == len(word):
            forms.append(form + count)  # viz: done
            return
        if not (run and word[i] == word[i - 1]):
            go(i + 1, form + count + word[i], 0)
        go(i + 1, form, run + 1)

    go(0, "", 0)
    return forms


def main():
    word = sys.stdin.readline().strip()
    print("\n".join(short_forms(word)))


main()
