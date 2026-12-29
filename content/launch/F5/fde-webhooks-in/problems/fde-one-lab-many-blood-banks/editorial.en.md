## The idea

When one program serves many customers, the first question for each request is: whose is it? The answer must come from something that **we** gave out, not from what a sender wrote inside. We made the key and put it into the address, so an event that comes to this address belongs to this bank. The field `bank` in the body is only what someone typed.

An address for each customer helps in other ways too. One can be closed without touching the rest, and when something goes wrong you see at once whose traffic it is.

## Step by step

**1. From key to bank.** Compare `req.params.key` with the `key` of each bank and with nothing else. The short name is printed on posters; whoever knows it must not be able to send events.

**2. Three answers.** Unknown is `404`. A bank that left is `410`: "there was one here, and it will not come back". It tells the lab's team that they should remove the address, not search for a fault.

**3. A shelf for each bank.**

```js
const kept = new Map(banks.map((b) => [b.bank, []]));
```

All shelves are there from the start, so an empty one gives `[]`, and `undefined` means one thing: no such bank. Ids from the lab never meet, because each bank has its own list.

**4. Show only what is needed.** The answer is built from `id`, `type` and `bag`. The key never leaves the program.

## Common mistakes

- `event.bank ?? bank.bank`: it looks careful and brings back yesterday's fault.
- One `Map` from event `id` to event for all banks: event 12 of Miraj replaces event 12 of Swargate.
- Finding the bank by key and forgetting to look at `open`.

## The whole solution

[[code-tabs]]
