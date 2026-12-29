**Write `keep_supported(sentences, sources, need, facts)`: keep only the sentences of an answer that their own sources support.**

A helper wrote "Guests may stay overnight [2]." Source 2 says that they may **not**.

- `sentences`: dicts with `text` and `marks`, a list of source numbers.
- `sources`: a list of texts; source 1 is the first.
- `need`: a percentage.
- `facts(text)` is given. It returns a dict:
  - `words`: the set of its words, without small ones such as `the` or `is`;
  - `numbers`: the set of its numbers as texts; `1,500` is `"1500"`;
  - `no`: `True` if it says `not`, `no`, `never`, `cannot` or `without`;
  - `points`: `True` if it begins with `It`, `This`, `That`, `These` or `They`.

Rules:

1. **Marks.** A sentence with empty `marks` uses those of the **next** sentence that has any. Only after that, a number without a source is ignored.
2. **Support.** One source supports a sentence if it has **every** number of the sentence, at least `need` percent of its words, and the same `no`. Two sources with half each do not support it together.
3. **Dropped** is a sentence that none of its sources supports. So is one that `points`, if the sentence directly before it was dropped.

**Return `{"kept": kept, "dropped": dropped}`.** `kept` holds a dict for each kept sentence, in order: its `text`, and in `marks` only the numbers that support it, each once, in their order. `dropped` holds the places of the dropped sentences, counted from 0.
