## The idea

Support has to look in now and then; that cannot be forbidden. What can be changed is that the right is **always there**. A look-in is a small key: made for one person, one society and one reason, and it goes bad by itself. And the customer can read who used it, without asking us.

## Step by step

**1. One place decides whose register is open.** A middleware before `/visits` sets `req.society`. The three routes then know nothing about support, and a fourth route added next month is covered too.

**2. Three questions to the key.** Is there one with this id, did *this* person open it, is it still good?

```js
const lookIn = lookIns.find((one) => one.id === id && one.by === req.person.id);
if (!lookIn || now() >= lookIn.until) { /* 403 */ }
```

Ids are 1, 2, 3; without `one.by` anybody in the support room uses a colleague's key, and the record names the wrong person.

**3. The end is a time, not a timer.** Every request compares. A timer would be lost at a restart. Ending early only moves `until`, and `Math.min` keeps an older end.

**4. Reading only.** The society's register is a record for the police. If a row must be corrected, their admin does it.

**5. The record.** It is written before the answer goes out, so a look cannot happen without its line. The admin sees the look-ins of their own society; tickets of other societies are none of their business.

## Common mistakes

- **A `support` role that may do everything**, "only for emergencies". On the day it is stolen, all societies are open.
- **Writing the reason into a log file of ours.** The customer never sees it.

## At the customer

Show the page to their committee before the contract: "This is every look we have taken, with the reason." It closes more questions than any paper.

[[code-tabs]]
