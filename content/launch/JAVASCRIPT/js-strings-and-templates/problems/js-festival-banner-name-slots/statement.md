A festival team prints many banners from a few templates. A template has slots such as `{chief}`: an opening brace, one or more small English letters, a closing brace. You are given a `Map` from slot names to the words that go there.

**Write `fillBanner(template, values)` that returns the new banner text.**

- Every slot whose name is in `values` is replaced by its words, **every time** it appears.
- A slot whose name is not in `values` stays as it is, braces included.
- The words are put in **exactly as they are**. They may contain `$` or even `{...}`; that text is never looked at again.
- Anything that is not a slot (for example `{ day }` or `{Day}`) stays as it is.
