## Problem

**Load a file with the parser that fits its name, and let a subclass change the parser for unknown names.**

```text
Input                             Output
6                                 2
load plain marks.csv 40,,35,      40 35
fields plain marks.csv            1
load plain notes.txt a,b;c        a,b;c
fields plain notes.txt            2
load office team.list ravi;asha   ravi asha
fields office team.list
```

`marks.csv` is cut at commas, and two of the four parts are empty, so 2 is printed. `notes.txt` has no known ending, so the plain importer keeps one field.

## Understand The Problem

- `load` is written once and is the same for all importers.
- `createParser` knows the endings, `defaultParser` knows what to do without one.
- Both can be overridden, so both must be called through the object itself.

> **Note:** `defaultParser` is a small factory method. In Python and JavaScript every method can be overridden; in C++ it must be `virtual`.

## Coming Up With The Solution

### Example 1: a file from another school

The file `fees.old` holds `5;6`. For `plain` it is one field, `5;6`. For `office` the same `load` runs, only `defaultParser` answers differently, and there are the fields `5` and `6`.

**Why this example?** One line of a subclass changes the result, and no line of `load` was copied.

### Brute force

Copy `load` into each importer and change one line. It gives the right output today. A new ending must then be added in every copy, and `audit`, which the program writes itself, would need one more.

### Optimal

`load` takes the parser from `createParser`. This finds the last dot, knows two endings and hands everything else to `defaultParser`. `OfficeImporter` overrides that one method. `AuditImporter` adds an ending and calls the old method for the rest.

```text
  Importer --------- uses ---------> «interface» Parser
  load, fields                        parse(content)
  createParser(fileName)               ^          ^
  defaultParser()                      |          |
      ^          ^               SplitParser  WholeParser
      |          |
  OfficeImporter |                    LengthParser
  defaultParser  |                   (the program's)
           AuditImporter (the program's)
           createParser, defaultParser
```

## Writing The Solution

Make one `Importer`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(length) for a load and the extra space is O(all fields).

Common mistake: Making the default parser in the constructor. The overridden method then runs before the subclass is ready, and in C++ the subclass's version is not called at all.

**Give each decision its own method, and a subclass can change just that one.**
