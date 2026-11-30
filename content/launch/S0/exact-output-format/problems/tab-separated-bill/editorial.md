## Problem

**Sunil's mandi bill goes into a spreadsheet, and the spreadsheet makes a new column at every tab. Print a fixed header and one row of values, with real tab characters between the columns.**

```text
Input:  Onion 12 450
Output: Item<TAB>Qty<TAB>Price
        Onion<TAB>12<TAB>450
```

Here `<TAB>` stands for one tab character. You cannot see a tab on the page, so we write it this way.

## Understand The Problem

This problem is about a character you cannot see. That is what makes it tricky.

> **Note:** A tab is **one** character. On the screen it jumps to the next column, so it can look like 2, 4 or 8 spaces. To the judge, a tab and a space are as different as `a` and `b`.

**Input.** One line: the item name, the quantity and the price. The starter has already read them into `item`, `qty` and `price`.

- Can the item name have spaces? **No.** It is one word of 1 to 12 letters.
- Can the item be in any case, like `kAJU`? **Yes.** We print it as typed.
- How big can the numbers be? The quantity is at most 99 and the price is at most 10000. Both fit easily in an `int`.

**Output.** Exactly 2 lines.

1. Line 1: `Item`, a tab, `Qty`, a tab, `Price`. This line is the same for every test.
2. Line 2: the item name, a tab, the quantity, a tab, the price.

Each line has exactly 2 tabs, and there is no space anywhere. A space next to a tab would make the spreadsheet cell read `Onion ` with an extra space, and the judge would also see the extra character.

**Process.** We do not calculate anything. We only put a tab between values. In code, the tab is written as `\t` inside quotes. The backslash and the `t` together make one character, just like `\n` makes one newline.

A first plan:

```text
READ item, qty, price          (already done by the starter)
PRINT "Item" TAB "Qty" TAB "Price", newline
PRINT item TAB qty TAB price, newline
```

## Coming Up With The Solution

**Example 1:** `Onion 12 450` → `Item<TAB>Qty<TAB>Price` and `Onion<TAB>12<TAB>450`

Why this example? It is the first sample and shows the full shape: a fixed header, then one row with 2 tabs.

**Example 2:** `Garlic 3 1200` → the same header and `Garlic<TAB>3<TAB>1200`

Why this example? The values change in length, but the number of tabs does not. A tab is not "enough spaces to line up". It is always exactly one character.

**Example 3:** `Rice 1 23` → the same header and `Rice<TAB>1<TAB>23`

Why this example? If you forget the second tab, you print `Rice<TAB>123`. That still looks like a number, so the mistake is easy to miss with your eyes. The judge does not miss it.

**Example 4:** `Item 1 1` → the same header and `Item<TAB>1<TAB>1`

Why this example? The item name is the same as a header word. It reminds us that line 1 is fixed text and line 2 comes from the variables.

We will follow Example 1 in the dry run.

**Observations.**

- Line 1 never changes, so it can be copied from the statement as one string: `"Item\tQty\tPrice"`.
- Line 2 has 3 values, so it needs exactly 2 tabs, one between each pair.
- The number of tabs in a line is always the number of columns minus 1.

### Brute force

Think of each line as a list of cells. For line 1 the cells are `Item`, `Qty`, `Price`. For line 2 they are the 3 values. Build the line cell by cell: before every cell except the first, add one tab character. Then print the line.

```text
FOR each cells in [["Item","Qty","Price"], [item, qty, price]]:
    line ← empty
    FOR i from 0 to 2:
        IF i > 0: add TAB to line
        add cells[i] to line
    PRINT line
```

This works for any number of columns, and that is a nice idea to keep for later. For 3 fixed columns it is more than we need.

### Optimal

Just write the tabs where they go. In C++: `cout << item << "\t" << qty << "\t" << price << "\n";`. In Java: `System.out.println(item + "\t" + qty + "\t" + price);`. The header is one fixed string with 2 `\t` inside it.

```text
PRINT "Item\tQty\tPrice"
PRINT item + "\t" + qty + "\t" + price
```

**A wrong turn.** You look at the expected output on the screen, see a wide gap, and type 4 spaces: `"Item    Qty    Price"`. On your screen the two outputs look the same. The judge compares character by character, finds a space where a tab should be, and says Wrong Answer. **Lesson: if the statement says tab, type `\t`. Never try to copy a tab by counting spaces.**

**Another wrong turn.** The header uses `\t`, but the row is written as `item + " " + qty + " " + price`. Half the bill is right and the other half is not. In the spreadsheet, the whole row lands in one cell.

> **Note:** If you are not sure what your program printed, think about each character in the line. A tab is code 9 and a space is code 32. They are different characters.

## Writing The Solution

Checklist before you submit:

- Is line 1 exactly `Item`, tab, `Qty`, tab, `Price`, with capital first letters?
- Did I use `\t` and not spaces?
- Does each line have exactly 2 tabs?
- Is there no space before or after any tab?
- Did I use the variables in line 2, not the sample values?

[[code-tabs]]

> **Note:** In C, `printf("%s\t%d\t%d\n", item, qty, price)` does the whole row in one call. The `\t` works inside a format string just like `\n`.

## Testing / Reflection

Let us dry-run the code on the sample `Onion 12 450`.

[[visual:bill-dry-run]]

| Step | item | qty | price | row |
|---|---|---|---|---|
| read | `Onion` | 12 | 450 | – |
| header | `Onion` | 12 | 450 | – |
| row | `Onion` | 12 | 450 | `Onion<TAB>12<TAB>450` |
| print | `Onion` | 12 | 450 | printed after the header |

**What is the time complexity?** O(L), where L is the length of the item name (at most 12). The rest of each line is a few fixed characters.

**What is the space complexity?** O(L) if you build the row as one string, or O(1) extra if you print the pieces one by one.

**Interesting observations.**

- Tabs are the reason files can be pasted into a spreadsheet and fall into neat columns. Real programs print them all the time.
- A missing tab is often invisible, because the values next to it still look fine. Only careful reading, or the judge, finds it.
- Escape sequences like `\t` and `\n` are 2 keys you press, but 1 character in the output.

**Common mistakes.**

- Spaces in place of a tab.
- One tab missing, which glues two values together.
- A space next to a tab, like `"\t "`.
- Header words in the wrong case, like `item` or `QTY`.
- Printing the sample values instead of the variables.

**Related problems.** Go back to `date-three-formats` if separators still feel new. Then try `pipe-row-record`, where the columns are drawn with `|` and exact spaces instead of tabs.

**Interview follow-up.** What if the bill had many rows, one per item? The header stays one line, and each row is printed the same way with tabs. You will print many rows once you learn loops in S1.

**A tab is one character you cannot see, so type `\t` and never count spaces.**
