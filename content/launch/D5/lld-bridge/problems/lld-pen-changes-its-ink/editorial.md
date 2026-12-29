## Problem

**Let a pen change its ink at any time and keep all that it has written.**

```text
Input                Output
10                   5
bottle well blue 8   3
gel tube red 4       blue:mango blue:app
pen mine well        8
write mine mango     well
write mine apple     3
page mine            0
used mine
change mine tube
write mine tea
write mine sun
```

The bottle writes mango and app and is empty. The gel writes tea, and its last letter of ink is too little for sun.

## Understand The Problem

- What is left is a fact of the ink, so two pens with one ink feel each other.
- What is written is a fact of the pen, so it stays when the ink goes.
- `change` gives back the old object itself, because it may be used again.

> **Note:** This is a bridge whose one side is exchanged while the program runs. With inheritance that is impossible: an object cannot change its class.

## Coming Up With The Solution

### Example 1: a shop's bill book with two pens

A bottle holds red for 4. Pen one writes `rice` and gets 4. It changes to a blue gel for 5 and writes `dal`. Its page is `red:rice blue:dal`, 7 letters are used, and the gel has 2 left for any pen.

**Why this example?** One page with two colours shows that the colour is fixed when the word is written.

### Brute force

Write `BottlePen` and `GelPen`. For another ink you must build another pen and move the page and the count by hand, and each new ink is one more pen.

### Optimal

`Pen` has a field for the ink. `write` asks it for ink and then for the colour, and stores the finished piece. `change` swaps the field and touches nothing else. `page` hands out a copy.

```text
                     has one, can be changed      «interface»
      Pen          ------------------------->        Ink
  page, used                                  flow(wanted), colour()
  write(word)                                    ^     ^     ^
  change(ink)                                    |     |     |
                                        BottleInk  GelInk  MagicInk
                                                         (program's)
```

## Writing The Solution

Make one `Pen`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(length) for a word, O(p) for a page and the extra space is O(p).

Common mistake: Asking for the colour when the page is read. It looks right as long as nobody changes the ink.

**Keep each fact in the object that should still have it after the change.**
