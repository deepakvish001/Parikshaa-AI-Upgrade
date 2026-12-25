A railway station has three announcement functions: platform, gate and late train. The station master sets how often each may really speak.

**Write `limit(k)`.** It returns a decorator. A function decorated with it runs for its first `k` calls; every later call returns `None` **without running it**. A running call gets the same arguments and returns the function's value.

**Each decorated function has its own count**, even when one decorator object is used on two functions.

The program around `limit` is written for you:

- `quota = limit(a)` is used on both the platform and the gate announcement,
- `limit(b)` is used on the late-train announcement.

It prints `silent` for `None`, and at the end how many times each of the three really ran.
