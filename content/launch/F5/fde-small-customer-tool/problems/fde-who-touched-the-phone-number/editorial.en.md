## The idea

"Who changed this?" is asked weeks later, when nobody remembers. The history can answer only if **every** way to a change writes a line, if the line says who it truly was, and if nothing else is in it. One forgotten way makes all the other lines worthless: then "no line" no longer means "nobody".

## Step by step

**1. One door.** The form and the sync both call the same function, and only there is a customer changed:

```js
db.changes.push({ at, who, customer: customer.id, field, from, to });
customer[field] = to;
```

Next month somebody adds an import. Through this door it gets its lines without knowing of them.

**2. The old value first.** `from` must be read before the customer changes. In the other order each line says that the number was always the new one.

**3. The person comes from the login.** Anybody can put `who=Omkar Bhide` into a form. `req.person` was found out by the server.

**4. Only real changes.** The page sends all three fields at each save. If each made a line, the one true change would drown among hundreds. Compare after tidying, or `9822041177` as a number "changes" the phone each night.

**5. Programs are people too.** In this story it was the sync: an old number in a workshop's list came back each night. `Workshop sync` in the column "Who" ends the quarrel at the desk.

**6. Customer and line are saved together.** `changeDb` writes both in one go, so there is no change without a line and no line without a change.

## Common mistakes

- The lines are sorted by `at` alone: lines of one save have the same time, and their order is then an accident.
- The history shows `null` or nothing for an empty city. `(empty)` is a statement; a blank cell is a question.
- The history is a log file on the server. It is true, and nobody at the desk can read it.

## What to tell the customer

"Leena and Omkar were both right. An old list at the workshop writes the number back each night. Correct it there once, and here you see that it stays."

## The whole solution

[[code-tabs]]
