Ek bank `n` payments ek ke baad ek bhejta hai. Har payment `k` gateways me se ek se jaati hai. **Plan** matlab istemaal hue gateways ki list, kram me.

Plan ko **blocks** me kaato: block matlab ek hi gateway wali lagataar payments ka sabse lamba hissa. Risk team plan tabhi manti hai jab dono niyam sahi hon:

- har block me kam se kam `lo` aur zyada se zyada `hi` payments hon;
- saath wale do blocks me payments ki ginti kabhi barabar na ho.

**Manzoor plans gino.** Ginti bahut badi ho sakti hai, isliye modulo `1000000007` do.

Function `countPlans(n, k, lo, hi)` likho (Python aur C me: `count_plans`) jo ye number lautaye.
