## Samasya

**Jab teeno hall jaana zaroori ho, tab joy minus chalne ka best nikalo.**

```text
Input   Output
3 2     13
9 1 1
8 2 1
7 1 6
```

Teen din hall 1, 2, 3 lene par joy 17 aur do walk, to 13. Sirf hall 1 me rehne par 24 milta hai, par vaada tootta hai.

## Samasya samjho

- `joy[i]` me teen numbers hain, har hall ka ek.
- Har baar hall badalne par `walk` lagta hai.
- Har hall kam se kam ek baar aana chahiye.

> **Note:** Vaada poore festival ka hai, isliye state me yaad rakhna padta hai ki kaun se hall ho chuke.

## Hal tak pahuncho

### Example 1: wo hall jo koi pasand nahi karta

Walk cost 1 aur har din ke 9, 8, 0 ho to critic zyadatar hall 1 me rehta hai. Phir bhi ek din hall 2 aur ek din hall 3 jaana padta hai, aur un dinon ka kram walks ki ginti badalta hai.

**Kyun ye example?** Isse dikhta hai ki zabardasti wali visit ki keemat hai, aur plan ko tay karna hai ki wo kahan de.

### Brute force

3 ki power n plans aazmao aur sahi wale rakho. Kuch dinon ke baad ye namumkin hai.

### Optimal

`dp[mask][h]` rakho: best total jab dekha gaya set `mask` ho aur aaj ka hall `h`. Har state se har hall `g` par jao, `g`, `h` se alag ho to `walk` do, joy jodo aur `g` ko mask me daalo. Sirf 24 states hain, isliye har din ka kaam bahut chhota hai. Jawab `dp[7][h]` me sabse bada hai.

## Code likho

Input padho, `bestFestival` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:film-critic-three-halls-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: kisi bhi mask ki best state le lena. Vaada sirf mask 7 nibhata hai.

**"Kaun se use ho gaye" wala chhota set state me aaram se baith jaata hai.**
