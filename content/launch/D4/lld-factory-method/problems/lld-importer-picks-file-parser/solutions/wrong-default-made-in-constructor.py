class Parser:
    def parse(self, content):
        raise NotImplementedError


class SplitParser(Parser):
    def __init__(self, separator):
        self._separator = separator

    def parse(self, content):
        return [part for part in content.split(self._separator) if part]


class WholeParser(Parser):
    def parse(self, content):
        return [content]


class Importer:
    def __init__(self):
        self._files = {}
        self._default = self.default_parser()

    def create_parser(self, file_name):
        ending = file_name.rpartition(".")[2] if "." in file_name else ""
        if ending == "csv":
            return SplitParser(",")
        if ending == "list":
            return SplitParser(";")
        return self._default

    def default_parser(self):
        return WholeParser()

    def load(self, file_name, content):
        self._files[file_name] = self.create_parser(file_name).parse(content)
        return len(self._files[file_name])

    def fields(self, file_name):
        return list(self._files.get(file_name, []))


class OfficeImporter(Importer):
    def default_parser(self):
        return SplitParser(";")


# ---- The program around your classes. ----
class LengthParser(Parser):
    def parse(self, content):
        return [str(len(content))]


class AuditImporter(Importer):
    asked = 0

    def create_parser(self, file_name):
        if file_name.endswith(".log"):
            return WholeParser()
        return super().create_parser(file_name)

    def default_parser(self):
        self.asked += 1
        return LengthParser()


def main():
    audit = AuditImporter()
    importers = {"plain": Importer(), "office": OfficeImporter(), "audit": audit}
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "load":
            print(importers[a[0]].load(a[1], a[2]))
        elif name == "fields":
            got = importers[a[0]].fields(a[1])
            print(" ".join(got) or "-")
            got.append("changed")
        else:
            print(audit.asked)


main()
