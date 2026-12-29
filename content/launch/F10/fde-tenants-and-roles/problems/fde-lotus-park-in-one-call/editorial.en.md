## The idea

Five steps in two houses cannot be one transaction. So the call must be able to **stop anywhere and be sent again**. For that it does not remember how far it came; it looks. Each step asks "was this done?" and does it only if not. Then the first call, the second and the call after a restart all run the same code.

## Step by step

**1. The first row holds the whole wish.** `asked: details` is written at once with the society. A later call is compared with that. The gates cannot serve for it: after a failure half of them are missing, and the honest second try would be answered with `409`. `isDeepStrictEqual` does not mind the order of the fields.

**2. Rows: look, then write.** `insertOnce` does this for the society, each gate and the admin.

**3. The sender: ask the other house.**

```js
const sender = society.sender ?? (await findSender(code)) ?? (await makeSender(code));
```

A lost answer looks exactly like a failure. Our own register says "no sender", and only the message company knows better.

**4. The welcome: a key that stays the same.** `welcome-lotus` is the same in each try, so the company sends it once. With the time as key, every try is a new message.

**5. Calls for one code in turn.** Looking and writing with waits between them is safe only if nobody else does the same. The promise of the last call is the queue; `catch` keeps a failed call from blocking the next.

## Common mistakes

- **"The row is there, so it is done."** A row says that it was begun. `state` says that it was finished, and it is written last.
- **Undoing everything after a failure.** The undoing can fail as well, and the sender costs money already.
- **One queue in memory with two servers.** There the database has to do it: a unique index on `code`, on `society` and `gate`.

## At the customer

Your colleague at the sales desk needs one rule only: "If it is red, press again." It pays to make that rule true.

[[code-tabs]]
