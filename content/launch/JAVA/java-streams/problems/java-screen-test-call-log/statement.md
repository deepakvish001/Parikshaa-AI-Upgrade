On a film set, actors stand in a queue and each has a score. An assistant runs `q` auditions on the same queue. Every audition picks the first `k` scores that are at least `low`, and writes a **log** of its own work.

**Write the method `audition`.** `static List<Integer> audition(List<Integer> scores, int kind, int low, int k, List<String> log)` returns the picked scores.

- **Kind 1:** go through the queue from the front. Add `see s` when a score `s` is looked at. If `s >= low`, add `call s`. Stop as soon as `k` actors are called. Nobody after that is looked at.
- **Kind 2:** the assistant first needs the whole queue in increasing order of score. So every score gets its `see s`, in queue order, before any call. Then go through the sorted scores and add `call s` for each `s >= low`, until `k` are called.

If fewer than `k` scores qualify, call all of them. The program prints the log and then the picked scores.
