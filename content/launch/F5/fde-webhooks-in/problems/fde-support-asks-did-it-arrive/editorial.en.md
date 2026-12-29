## The idea

Half of the questions about an integration are "did it arrive, and what did you do with it?". If only a developer can answer, you will be that developer for as long as the customer lives. A plain list of what came in moves the question to the people who are asked it.

Two things make the list worth trusting: an event is in it **before** we begin to work, and a failure is in it with its reason.

## Step by step

**1. Note, then work, then finish the row.** The row goes in with the state `working` and is changed when `handle` ends. A row made only at the end would never show the events that hang, and those are the ones support asks about.

**2. Two readers, two answers.** The lab gets `500`, so that it tries again, and no reason. Support gets `error.message`.

**3. Build the row by name.** Six fields are named; nobody has to remember to take the donor out. If the lab adds a field with an address tomorrow, it does not appear here by itself.

**4. Choose first, cut afterwards.**

```js
const found = rows.filter(/* before, bag, state */).reverse();
const events = found.slice(0, limit);
```

The other way round, "the failed ones" means "the failed ones among the last 20", and support reads an empty list as good news.

**5. A page that stays in place.** New events arrive while support reads. With `?page=2` every row would move down and some would show twice. `before` ties the page to a row instead. `older` is a number only if `found` is longer than the page.

## Common mistakes

- `older` is set whenever the page is full: at exactly 20 rows it leads to an empty page.
- `Number(limit) || 20`: a typing mistake is hidden, and `limit=0` gives 20 rows.
- `{...event, state}` in the row: names and phone numbers of donors are on the support screen.

## The whole solution

[[code-tabs]]
