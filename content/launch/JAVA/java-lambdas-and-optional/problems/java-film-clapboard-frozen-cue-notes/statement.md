A film set has `n` scenes. `takes[s]` is the current take number of scene `s`, and a retake raises it by `1`. The director's assistant prepares **cues**: notes that are read out later, maybe many times.

**Write the method `static void addCues(List<Supplier<String>> cues, int from, int to, int[] takes)`.** For every scene `s` from `from` to `to`, in this order, it adds one `Supplier<String>` to the end of `cues`. Each call of `get()` on that cue returns four numbers separated by single spaces:

1. its scene `s`,
2. the take number of scene `s` **at the moment the cue was added**,
3. the take number of scene `s` **now**, at the moment of this call,
4. how many times **this cue** has been read, counting this call.

The program around the method is written for you. It creates cues, does retakes and reads cues, and prints what each read returns. A cue does its work only when it is read.
