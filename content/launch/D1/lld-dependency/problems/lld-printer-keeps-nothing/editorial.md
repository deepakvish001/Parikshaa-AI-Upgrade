## Problem

**Let a printer use a document for one call, and remember only its own counts.**

```text
Input        Output
6            3
write a 24   1
print 1 a    3
print 2 a    6
print 1 a    a
used 1
last 1
```

24 lines take 3 sheets of 10 lines, or 1 sheet of 25. Printer 1 printed twice, so it has used 3 + 3 = 6 sheets.

## Understand The Problem

- `printDocument` gets the document as a parameter. That is a dependency: the weakest link between two classes.
- `sheetsUsed` and `lastTitle` speak of the past, so later changes to the document must not reach them.
- Each printer object has its own fields, so two printers never mix their counts.

> **Note:** A field that holds another object says "I need this all the time". Here that would not be true.

## Coming Up With The Solution

### Example 1: a copy shop with a printer of 10 lines a sheet

A page called `form` has 11 lines. It is printed: 2 sheets. Its owner then cuts it to 3 lines and calls it `slip`. The printer still says 2 sheets and `form`. A new print takes 1 sheet, so now it says 3 and `slip`.

**Why this example?** The page changes between two questions, and only a printer that kept no page answers right.

### Brute force

Keep a list of all printed documents and work out both answers when asked. The list grows for ever, and the answers change when somebody edits a page.

### Optimal

Inside the call, ask for the lines and the title once. Add the rounded-up sheets to a sum and store the title as text. After the return, no link to the document is left. The class is small, easy to test, and works with every kind of `Document`.

```text
   Printer - - - uses, for one call - - - > «interface»
   linesPerSheet                            Document
   sheets, lastTitle                        title(), lineCount()
   printDocument(document)                       ^
   sheetsUsed(), lastTitle()                     |
                                            Paper (the program's)

   No field of Printer holds a Document.
```

## Writing The Solution

Make one `Printer`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for a call and the extra space is O(1).

Common mistake: Writing `this.last = document` because it is quick. It passes as long as nobody touches the document after printing.

**If you need an object only for one call, take it as a parameter and let it go.**
