**Write the classes `SplitParser`, `WholeParser`, `Importer` and `OfficeImporter`**, which read small files. The parser is chosen by the file's name, and a subclass may choose another one for the names nobody knows.

The interface `Parser` is given. Its method `parse(content)` returns the list of fields in the text.

- `SplitParser(separator)`: cuts the text at every `separator` (one character) and leaves out empty fields. With `,` the text `a,,b,` has the fields `a` and `b`.
- `WholeParser()`: the whole text is one field.
- `Importer()`:
  - `createParser(fileName)` returns a parser. It looks at the **ending**, what stands after the last dot: `csv` gives a `SplitParser` for `,`, and `list` one for `;`. For every other ending, and for a name without a dot, it returns what `defaultParser()` returns.
  - `defaultParser()` returns a `WholeParser`.
  - `load(fileName, content)` takes the parser from `createParser`, keeps the fields under `fileName` in place of older ones, and returns how many there are.
  - `fields(fileName)` returns the fields of the last load of that name, or an empty list. The list is a copy that the caller may change.
- `OfficeImporter()` is an `Importer` whose default is a `SplitParser` for `;`. Nothing else is different.

`defaultParser()` is called once for each load that needs it, and at no other time.

The program has a subclass of its own, `AuditImporter`. It overrides `defaultParser` and `createParser`, and counts the calls of the first. `load` must respect both.

In Python: `create_parser` and `default_parser`.
