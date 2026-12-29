Write `static void addCues(List<Supplier<String>> cues, int from, int to, int[] takes)`, which prepares notes to be read later. `takes[s]` is the current take number of scene `s` (there are `n` scenes), and a retake raises it by `1`.

For every scene `s` from `from` to `to`, in this order, add one `Supplier<String>` to the end of `cues`. Each call of `get()` on it returns four numbers separated by single spaces:
1. its scene `s`,
2. the take number of `s` **when the cue was added**,
3. the take number of `s` **now**, at this call,
4. how many times **this cue** has been read, counting this call.

The program creates cues, does retakes and reads cues. A cue does its work only when read.
