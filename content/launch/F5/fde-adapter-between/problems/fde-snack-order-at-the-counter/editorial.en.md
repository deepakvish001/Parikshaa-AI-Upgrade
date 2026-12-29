## The idea

An adapter is a border. On one side people speak our words, on the other side theirs, and **no code crosses the border untranslated**. So write two functions, one for each direction, and let the routes do nothing but call them. When billing renames a field next year, one function changes and no counter notices.

## Step by step

**1. One table, two directions.** `codes.json` goes from our word to their code. For the way back, turn it round once at the start:

```js
new Map(Object.entries(table).map(([word, code]) => [code, word]));
```

Never write the second table by hand: one day the two will not agree. A `Map` also keeps `3` a number, where an object would turn the key into `"3"`.

**2. Taking `S11F12` apart.** The screen is all the digits after `S`, the seat is the rest: `/^S(\d+)(.+)$/`. Taking "the second character" works until screen 10.

**3. Rupees as text to paise.** `Number("1136.10") * 100` is `113609.99999999999`. The product must be rounded, not cut.

**4. Two kinds of unknown.** A word that *we* do not know is the caller's mistake: `400`, before billing hears of it. A code that *they* added last night is nobody's mistake here. Showing it as `waiting` would send a boy running for a snack that was cancelled; failing the whole list would hide all other orders. So the field says `unknown`, and the log keeps the code for the person who will add it to the table.

## Common mistakes

- `ours.status.get(code) ?? "waiting"`: a guess that looks like a fact.
- Sending an unknown snack on as it is and hoping that billing refuses it.
- Mapping the codes in the POST but not in the filter `?status=`.

## The whole solution

[[code-tabs]]
