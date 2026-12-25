Delivery hub par `n` parcels belt par ek line me khade hain. Parcel `i` ka security grade `a_i` hai.

Packer is line ko crates me kaat-ta hai. Har crate me **lagataar** parcels aate hain, kam se kam `1` aur zyada se zyada `K`, aur har parcel theek ek crate me jaata hai. Phir har crate par ek code ki seal lagti hai: `1` se `g` tak koi poora number, jahan `g` us crate ka **sabse bada grade** hai.

**Plan** matlab line kaatne ka ek tareeka aur har crate ka code. Do plans alag hain agar line alag jagah se kati ho, ya kisi crate ka code alag ho.

**Plans ko modulo `998244353` gino.**

Function `sealPlans(n, K, a)` likho (Python aur C me: `seal_plans`) jo ye ginti lautaye.
