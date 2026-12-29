## The idea

A CSV file has two readers. The first cuts it into cells, and the **quotes** are for that one. The second is the spreadsheet program, which looks at each cell and works out what begins like a formula. The `'` is for that one. They are two separate steps, and their order matters.

## Step by step

**1. First the `'`, then the quotes.** The `'` belongs to the text, so it must be inside the quotes:

```js
const textCell = (text) => quote(/^[=+\-@\t]/.test(text) ? `'${text}` : text);
```

The other way round gives `'"- wiper…"`: the cell now begins with `'`, its quotes no longer count, and the comma cuts it in two.

**2. Who wrote the cell?** That is the question that decides. Names, phones and the words of the workshop came from other people. The amount is worked out by us from a whole number: it cannot be a formula. With a `'` before `-450.50` the refund would be a text, and the total of the month would be too high without any error.

**3. Quotes inside quotes** are written twice: `Tyre 15" x 2, balancing` becomes `"Tyre 15"" x 2, balancing"`. A line break inside quotes is part of the cell.

**4. The first sign of the file.** `\uFEFF` is invisible. Many spreadsheet programs take a file without it for an old encoding, and that made odd signs of the Hindi name in JC-2201.

**5. The file is what the link says.** `Download Indore` with every city in it is a wrong number waiting to be paid.

## Common mistakes

- `cell.replace('"', '""')` doubles only the first quote.
- Only commas are looked for: a line break in the work cuts the row in two.
- Phones such as `+91 98260 11742` are forgotten; the program takes the `+` for a sum.

## What to tell the customer

"Names show as they were written. If you see a small `'` before a phone number, it keeps your sheet from working it out. The amounts are true numbers, so you can add them."

At work a library writes the quotes for you. Hardly any adds the `'` by itself, so ask before you trust one.

## The whole solution

[[code-tabs]]
