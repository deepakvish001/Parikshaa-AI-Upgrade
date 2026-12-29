Count the ways to cut a row into crates and give every crate a code.

- `n` parcels stand in a row. Parcel `i` has grade `a_i`.
- Each crate takes **consecutive** parcels, at least `1` and at most `K`, and every parcel is in exactly one crate.
- Each crate gets a code from `1` to `g`, where `g` is the **largest grade** inside it.
- A **plan** is a way to cut together with a code for every crate. Plans differ if they cut differently, or if some crate has a different code.

**Count the plans, modulo `998244353`.**

Write the function `sealPlans(n, K, a)` (in Python and C: `seal_plans`) that returns this count.
