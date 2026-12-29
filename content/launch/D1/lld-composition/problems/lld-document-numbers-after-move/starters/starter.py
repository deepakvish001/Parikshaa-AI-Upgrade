class Document:
    def add_section(self, name, under):
        return False  # TODO

    def add_paragraph(self, name, under):
        return False

    def move(self, name, under, place):
        return False

    def remove(self, name):
        return False

    def number_of(self, name):
        return ""

    def outline(self):
        return []


# ---- The program around your classes. ----
def main():
    docs = {"main": Document()}
    doc = docs["main"]
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "open":
            doc = docs.setdefault(a[0], Document())
        elif name == "number":
            print(doc.number_of(a[0]) or "none")
        elif name == "outline":
            print(" ".join(doc.outline()) or "-")
        else:
            if name == "section":
                done = doc.add_section(a[0], a[1])
            elif name == "para":
                done = doc.add_paragraph(a[0], a[1])
            elif name == "move":
                done = doc.move(a[0], a[1], int(a[2]))
            else:
                done = doc.remove(a[0])
            print("yes" if done else "no")


main()
