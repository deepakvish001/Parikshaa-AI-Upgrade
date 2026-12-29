## Problem

**Print, search, change and copy a page whose nodes may be of any kind.**

```text
Input                      Output
8                          <div><p class="hot">hi</p><p class="big hot"></p></div>
element page - div -       2
element a page p hot       <p class="hot">hi</p>
text t a hi                <p class="big hot"></p>
element b page p big,hot   replaced
render page                <div><p class="big hot"></p><p class="big hot"></p></div>
select page p hot
replace page a b
render page
```

Both paragraphs match `p` and `hot`. A copy of the second takes the place of the first, so the page shows it twice.

## Understand The Problem

- All four methods belong to every node. A text has short answers: nothing to select, nothing to replace.
- `select` returns the page's own elements, so a class added to them shows in the page.
- "The very object" means the same object in memory, not the same look.

> **Note:** This is the Composite pattern, with a copy method like that of the Prototype pattern.

## Coming Up With The Solution

### Example 1: a notice board page

`board` holds `list`, and `list` holds `item`. Replace `item` by `board`. A copy of the whole board is made first, with a copy of `item` in it. Then it goes to the old place. The page has two levels more and still ends.

**Why this example?** If the board itself went in, printing would walk round for ever.

### Brute force

Treat the page as a string. Rendering is free, but two equal parts cannot be told apart, and what is found is only text, to which no class can be added.

### Optimal

Each class does its own part and passes the call on. An element adds itself to the found list and then asks its nodes. For `replace` it compares each of its nodes with `old`, puts the copy in its slot, or asks that node to go on below. `copy` builds a new element with its own class list and copies of all nodes. The program's frame does the same, so nobody asks for a class.

```text
                «interface»
                 PageNode <-----------------+
  render, select, replace, copy             | 0..*
     ^           ^            ^             |
     |           |            |             |
   Text       Element       Frame (the program's, holds one)
            tag, classes                    |
            append, addClass                |
                 |                          |
                 +--------- holds ----------+
```

## Writing The Solution

Make one `Element`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) for a command and the extra space is O(n).

Common mistake: Copying only the outer element. The nodes inside are then shared, and a class added in the page also appears in the template.

**In a tree every node has one place, so what goes in twice must be copied.**
