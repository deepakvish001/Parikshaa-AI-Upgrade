## The idea

Many systems do this before they send events: they ask the address something that only its owner can answer. It proves two things. The address is really ours, and our program reads what it is sent. Without this step anyone could type our address into the lab's form and flood us, or type a stranger's.

So the answer must be exact. The lab compares our body with its word, letter by letter.

## Step by step

**1. The code first.** `req.query` holds the parts of the address after `?`, already decoded: `bag%20118` is `bag 118` there. A `code` that is missing is `undefined`, which is not equal to our text either, so one comparison covers both cases.

**2. Then the word.** A missing word is `undefined` and an empty one is `""`. Both are falsy.

**3. The word alone, as plain text.**

```js
res.type("text/plain").send(word);
```

`res.json(word)` would put quotes around it. `res.send(word)` alone calls it `text/html`, and then a word such as `<b>` is a piece of a web page. Never send back a stranger's text as HTML.

## Common mistakes

- Reading the word out of `req.url` by hand and sending `bag%20118`.
- Answering the word even if the code is wrong: then anyone can confirm our address for themselves.
- Trying it with one simple word only. Test with a space and an `&` before you ask the customer to press "Confirm".

## The whole solution

[[code-tabs]]
