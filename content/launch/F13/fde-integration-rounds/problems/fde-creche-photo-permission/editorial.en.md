## The idea

There are two questions in this brief, and they need different things. "May we print it **now**?" wants one yes or no. "Who said what, and when?" wants the whole past. If you keep only a field `photoAllowed: true`, the second question can never be answered. So keep **every answer as an entry, and work out today's state from the entries**.

## Step by step

**1. One function holds the rule.**

```js
const last = readBook().findLast((e) => e.child === child && e.purpose === purpose);
```

Then there are four cases: no entry, a no, a yes to an old text, a yes. The order matters little, but there must be four words, for Mrs Deshpande acts differently on each: "never asked" means send the paper, "said no" means do not ask again tomorrow.

**2. The list for the printer uses the same function.** Collect the different children in the book, and keep those for whom the function says `may`. If the list had a rule of its own, the two would differ one day, and that day a photo is printed.

**3. Yes and no are not alike.** To agree, a parent must have read the present text. To refuse, nothing is needed. A system that turns down a no because of an old form number does the very harm that it was built against.

**4. Nobody asked means no.** The empty case must fall on the safe side by itself, not by a check that someone may forget.

## Common mistakes

- `book.some((e) => e.answer === "yes")`: every child that ever had a yes stays on the list. This is Ira's case again.
- The version compared on the way in only. The text changes later, and yesterday's yes is then a yes to words nobody showed the parent.
- The same check of the version for both answers.

## What to say at the end

Ask what happens when the two parents disagree. Our rule, the last answer counts, is simple, but it is the customer's decision and not ours. A careful creche may want "one no is enough".

[[code-tabs]]
