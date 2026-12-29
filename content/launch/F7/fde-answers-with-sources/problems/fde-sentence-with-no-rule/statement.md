The helper wrote to a student: "Guests may stay overnight [2]." Source 2 says that guests may **not** stay overnight. The mark was real, and almost all the words were there. The warden now wants every sentence checked against its own sources before the answer goes out. A sentence that fails is left out.

The program cuts the answer into sentences for you, and gives you `facts(text)`. It returns a dict:

- `words`: the set of its words, without small ones such as `the` or `is`;
- `numbers`: the set of its numbers as texts; `1,500` is `"1500"`;
- `no`: `True` if it says `not`, `no`, `never`, `cannot` or `without`;
- `points`: `True` if it begins with `It`, `This`, `That`, `These` or `They`.

**Write `keep_supported(sentences, sources, need, facts)`.** Each sentence is a dict with `text` and `marks`, a list of source numbers. `sources` is a list of texts; source 1 is the first.

1. **Which marks.** Models often put one mark behind two sentences. A sentence whose `marks` are empty uses those of the **next** sentence that has any. A number without a source is ignored.
2. **Support.** One source supports a sentence if all three hold: it has **every** number of the sentence; it has at least `need` percent of the sentence's words; and its `no` is the same. Two sources that hold half each do not support it together.
3. A sentence is **dropped** if none of its sources supports it. It is also dropped if it `points` and the sentence directly before it was dropped: nobody would know what "It" is.

Return `{"kept": kept, "dropped": dropped}`. `kept` holds a dict for each kept sentence, in order: its `text`, and in `marks` only the numbers that support it, each once, in the order in which they stood. `dropped` holds the places of the dropped sentences, counted from 0.
