Ek godown mein `n` crates ek line mein rakhe hain. Checker crates ki copy kabhi nahi banata. Wo ek **view** se kaam karta hai: pehle crate ka pointer aur usme kitne crates hain.

```c
struct view { const int *p; int len; };
```

Shuru mein view poori row ka hai. Har request `from count` positions `from`, `from + 1`, ..., `from + count - 1` ke crates maangti hai, jo **current view ke andar** 0 se gine jaate hain. Sirf wahi positions rakhi jaati hain jo current view mein hain. Negative `from` end se **nahi** ginta: wo positions bas hoti hi nahi. Result naya current view ban jaata hai. Request `R` wapas poori row par le jaati hai.

**Do functions likho.**

- `struct view clip(struct view v, int from, int count)` naya view return karta hai. Wo unhi crates par point karta hai. Agar kuch nahi bachta, to uska `len` `0` hai aur `p` `v.p + s` hai, jahan `s` matlab `from` ko `0` se `v.len` ki range mein dhakela hua.
- `int heaviest(struct view v)` view ka sabse bada weight return karta hai, ya khaali view ke liye `0`.

`main` likha hua hai. Har request ke baad wo print karta hai ki view row mein kahan se shuru hota hai, uski length aur sabse bhaari crate.
