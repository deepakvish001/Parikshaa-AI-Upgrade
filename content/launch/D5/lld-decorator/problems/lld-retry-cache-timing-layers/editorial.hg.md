## Samasya

**Teen layers banao jo ek doosre ko nahi jaanti, aur ek client jo unhe sahi kram mein lagata hai.**

```text
Input                 Output
6                     40
set rice 40           40
slow 20               2 1 1 0 0 0 20
client shop 2 5 100
ask shop rice
ask shop rice
counts shop
```

Hit cache par hi khatam hota hai, isliye retry aur service ko pata bhi nahi chalta. Timing usse bahar hai aur use ginti hai.

## Samasya samjho

- Layers ko sirf `-1` par sahmat hona hai. Retry us par kaam karta hai, cache use nahi rakhta, timing use aage de deti hai.
- Sab layers ko wahi `Counts` milta hai. Kisi layer ko doosri se uska number poochhna nahi padta.
- Purana jawab na hone se behtar hai, par wo purana hi rehta hai, isliye agli call phir koshish karti hai.

> **Note:** Clock aur counts bahar se diye jaate hain. Isliye program bina ruke hi rukne ko test kar sakta hai.

## Hal tak pahuncho

### Example 1: ek failure do kram mein

Nayi key, ek failure, do tries, ek call 10 ms, wait 5 ms. Timing, cache, retry: 1 call, 1 miss, 1 retry, 25 ms. Retry cache ke bahar ho to usi sawaal ke 2 misses hain.

**Kyun ye example?** Bulane wale ko wahi jawab milta hai, sirf counts batate hain ki kaunsa kram bana.

### Brute force

Ek method jo cache dekhta hai, loop chalata hai, sota hai aur naapta hai. Client chalta hai, par sirf timing, ya cache ke bahar retry chahiye to sab phir likhna padta hai.

### Optimal

Har layer `inner.call(key)` ke aas paas apna ek kaam karti hai. Kram sirf `Client` ka constructor jaanta hai: service par retry, us par cache, sabse bahar timing.

```text
                «interface» Service: call(key)
     ^            ^           ^           ^            ^
     |            |           |           |            |
  Client        Timing      Cache       Retry       Remote
     |          (inner)    (inner)     (inner)   (the program's)
     |            |           |           |
     |            +-----+-----+-----+-----+
     |                  |           |
     |                  v           v
     |               Counts       Clock
     +---> holds one layer of each, in the right order
```

## Code likho

Ek `Client` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(t) for a call, t tries hai aur extra space O(k) for k keys hai.

Aam galti: Kram andaaze se chunna. Retry bahar ho to purana jawab bhi use success lagta hai, aur service ko doosri try milti hi nahi.

**Layers aasaan hain, unka kram hi design hai.**
