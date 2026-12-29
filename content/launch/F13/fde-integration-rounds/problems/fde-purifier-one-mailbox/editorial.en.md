## The idea

An inbox with routing is a small chain of decisions, and **their order is the design**. Has it been seen? Is it from a machine? Does it belong to a ticket? Only then: which team, and who? Each decision either answers or lets the mail go on.

## Step by step

**1. Seen ids first, and noted before the first `await`.**

```js
seen.set(mail.id, ticket.ticket);
await sendMail(…);
```

With the lines the other way round, a second delivery in those few milliseconds makes a second ticket. The `Map` keeps the answer too, so the repeated mail gets the same number.

**2. A number in the subject is a claim, not a proof.** Anybody can type `[NW-1001]`. If the number were enough, a stranger could write into Sunita's ticket, and in the next step somebody would send him the answer meant for her. So compare the sender, in small letters.

**3. Whole words.** `text.includes("bill")` sends Mr Billimoria's leak to the billing team. A pattern with `\b` on both sides and the flag `i` does what a person means by "the word stands there", and works for `charged twice` as well.

**4. Count the load when you need it.** A counter for each person has to be right after opening, closing and opening again. Counting the open tickets is one line and cannot drift. With some thousands of tickets it is still fast enough.

**5. The first of the smallest.** Go through the team in order and change only on `<`, never on `<=`. Then a tie goes to the first name by itself.

## Common mistakes

- Answering the machine's mails. Their machine answers ours, and by the morning there are 4,000 tickets.
- Counting closed tickets too: whoever works fast then gets less and less.
- A closed ticket that swallows the new mail. The customer wrote "it leaks again" and nobody sees it.

## What to say at the end

The rules lie in a file, so the customer can change them without us. I would ask them for 200 old mails on the first day and run the rules over them: how many land in `front`, and how many in the wrong team?

[[code-tabs]]
