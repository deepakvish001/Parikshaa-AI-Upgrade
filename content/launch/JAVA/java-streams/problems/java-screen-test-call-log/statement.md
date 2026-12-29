Write `static List<Integer> audition(List<Integer> scores, int kind, int low, int k, List<String> log)`: pick the first `k` scores that are at least `low`, **logging** the work done, and return the picked scores. `q` such auditions run on the same queue.

- **Kind 1:** go from the front. Add `see s` when score `s` is looked at; if `s >= low`, add `call s`. Stop as soon as `k` are called; nobody after that is looked at.
- **Kind 2:** first the whole queue is needed in increasing order, so every score gets `see s`, in queue order, before any call. Then go through the sorted scores and add `call s` for each `s >= low`, until `k` are called.

If fewer than `k` qualify, call all of them. The program prints the log, then the picked scores.
