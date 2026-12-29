## The idea

`===` on two texts may stop at the first letter that differs. Somebody who measures many answers can guess a secret letter by letter. `timingSafeEqual` always looks at everything. But it wants two buffers of **the same size**, and a stranger decides how long his text is. All three points of the letter come from this.

The way out: do not compare the texts, compare their **hashes**. SHA-256 makes 32 bytes of any text. Two equal texts have equal hashes, and nobody can find two different texts with the same one. So the sizes always fit, and the length of our key shows nowhere.

## Step by step

**1. What is missing.** A header that was not sent is `undefined`, and `update(undefined)` throws. So `sent` must be a text.

**2. What we forgot to set.** If `OFFICE_KEY` is empty on a new server, an empty header would equal it, and the office stands open. A secret that is not set matches nothing.

**3. Compare.**

```js
return timingSafeEqual(digest(sent), digest(right));
```

Leaving early in steps 1 and 2 tells a stranger nothing about the secret itself.

## Common mistakes

- `Buffer.from(sent, "hex")`: it stops quietly at the first letter that is not hex. So `…zz` at the end is dropped and the signature counts as right, which was point 3. And a key of ordinary words becomes an empty buffer, equal to every other one.
- `sent.length === right.length` for texts: `é` is one letter and two bytes, so `timingSafeEqual` throws all the same.
- `try` and `catch` around it all: it hides the crash and still ends early.

## What to tell the customer

"All three points are mended, in one function that both checks use. Please send your five-letter signature again: the answer is now `401`."

## The whole solution

[[code-tabs]]
