def read_notice(notice, word):
    parts = notice.split(":")
    label, message = (parts[0], parts[1]) if len(parts) > 1 else ("", notice)
    return (label, message, message.find(word))


def main():
    for _ in range(int(input())):
        notice = input()
        word = input()
        label, message, at = read_notice(notice, word)
        print(f"label=[{label}]")
        print(f"message=[{message}]")
        print(f"at={at}")


main()
