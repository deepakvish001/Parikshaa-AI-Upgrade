## Problem

**Write any chart in any format without a method for each pair.**

```text
Input                 Output
10                    yes
bar north sales       yes
share south visits    yes
row north a 3         yes
row north b 4         sales:a=3,b=4
row south a 1         visits;a;33;b;66
row south b 2
line paper
csv screen
export north paper
export south screen
```

The bar chart draws 3 and 4 on a line canvas. The share chart draws 33 and 66 on a csv canvas, because 1 and 2 are parts of 3.

## Understand The Problem

- A chart decides which marks there are and how large they are.
- A canvas decides how title and marks look as text.
- The exporter only brings them together: new canvas, draw, finish.

> **Note:** Both sides depend on `Canvas`, and no side depends on the other. This shape is often called a bridge.

## Coming Up With The Solution

### Example 1: a cricket score in a new format

A running chart has the rows 5 and 2. On a line canvas it says title, 5, 7. A new format that keeps only the largest mark hears the same three calls and answers with the label of 7. Neither class was changed for the other.

**Why this example?** One new class on one side worked at once with all classes of the other side.

### Brute force

Give each chart a method for each format and choose by both classes. Two and two make four, five and five make twenty-five, and nobody outside can add one.

### Optimal

Let `drawOn` speak only to `Canvas`, and give each format a canvas class that collects what it hears. `Exporter` keeps two maps, takes a new canvas for each export and returns `finish()`. `exportAll` calls `export` for each format in the order of adding.

```text
                      Exporter
              0..* /            \ 0..*
        «interface»              «interface»
           Chart                    Format
        add, drawOn               newCanvas
             \                       /
        uses  \     «interface»     / makes
               -->     Canvas    <--
                title, mark, finish

  charts:  BarChart, ShareChart, RunningChart (the program's)
  formats: LineFormat, CsvFormat, TagFormat, PeakFormat
           (the last two are the program's)
```

## Writing The Solution

Make one `Exporter`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m) for an export of m marks and the extra space is O(m).

Common mistake: Keeping one canvas in the format. The first export looks right, and the second one still carries the marks of the first. The canvas has the state of one export, so each export needs its own.

**When two families grow, let them meet at one small interface.**
