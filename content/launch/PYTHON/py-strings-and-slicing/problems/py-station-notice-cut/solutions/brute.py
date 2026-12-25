def main():
    for _ in range(int(input())):
        notice = input()
        word = input()
        cut = None
        for i in range(len(notice)):
            if notice[i] == ":":
                cut = i
                break
        if cut is None:
            label, message = "", notice
        else:
            label, message = notice[:cut], notice[cut + 1:]
        at = -1
        for i in range(len(message)):
            if message[i:i + len(word)] == word:
                at = i
                break
        print("label=[" + label + "]")
        print("message=[" + message + "]")
        print("at=" + str(at))


main()
