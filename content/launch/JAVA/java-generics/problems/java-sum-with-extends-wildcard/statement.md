The mess store keeps several registers of amounts used. They do not all store the same type of number. One holds `Integer`, one `Long`, one mixes both, and one counts in dozens with a class `Dozen extends Number`. A negative amount is something returned to the store.

The warden counts **each entry as at most `cap`**: a larger entry counts as `cap`.

**Write two methods:**

- `static long total(List<? extends Number> register, long cap)` returns the sum of all entries after the limit. An empty register gives `0`.
- `static int biggest(List<? extends List<? extends Number>> registers, long cap)` returns the number (starting at `1`) of the register with the largest such total. On a tie, return the smallest number.

The program gives you `Dozen`, whose `longValue()` is twelve times the dozens. It calls `total` for each register, and then `biggest` once.
