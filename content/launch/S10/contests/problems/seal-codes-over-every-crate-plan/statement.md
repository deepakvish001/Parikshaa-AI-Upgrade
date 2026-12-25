At a delivery hub, `n` parcels stand in a row on a belt. Parcel `i` has security grade `a_i`.

The packer cuts the row into crates. Each crate takes **consecutive** parcels, at least `1` and at most `K` of them, and every parcel goes into exactly one crate. Then each crate is sealed with a code, a whole number from `1` to `g`, where `g` is the **largest grade** inside that crate.

A **plan** is a way to cut the row together with a code for every crate. Two plans differ if they cut the row differently, or if some crate has a different code.

**Count the plans, modulo `998244353`.**

Write the function `sealPlans(n, K, a)` (in Python and C: `seal_plans`) that returns this count.
