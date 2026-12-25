## Samasya

**Har sawaal me gino ki kitne starting transformers ke pulse k minute baad v par hain.**

```text
Input                   Output
8 5                     2
2 3 1 1 4 4 7 5         3
1 1                     2
1 2                     1
1 3                     1
4 2
7 1000000000000000000
```

Loop 1, 2, 3 hai, 1 ke neeche 4, 4 ke neeche 5 aur 6, aur 5 ke neeche 8. 2 minute me 2 wala pulse 3, 1 jaata hai, aur 5 aur 6 wale 4, 1.

## Samasya samjho

- Har sawaal ek jagah `v` aur ek time `k` poochta hai, aur starts ginta hai.
- Loop wala transformer apne poore hisse se pulses paa sakta hai.
- Loop ke bahar wala transformer sirf apne neeche se pulses paata hai.

> **Note:** k, n se bahut bada hai, to koi bhi solution k steps nahi chal sakta.

## Hal tak pahuncho

### Example 1: do ka ek loop aur ek tail

to = 2, 1, 2, 3 lo. Minute 3 par transformer 1 ke baare me poochho. Starts 1 se 4 hain jinki depth 0, 0, 1 aur 2 hai. 2 wala pulse 3 minute baad 1 par hai. 4 wale ko pehle 2 tak 2 minute lagte hain, phir ek step 1 tak. To 2 aur 4 wale pulse wahan hain.

**Kyun ye example?** Isse dikhta hai ki gehra start loop wale start jaisa hi hai, bas uski position depth jitni peeche khisak jaati hai.

### Brute force

Har sawaal ke liye har start ko simulate karo. 20000 sawaal aur 50000 starts par bahut slow.

### Optimal

Agar v loop ke bahar hai, to minute k par pulse sirf uske subtree ke us node se aata hai jo theek k level neeche hai. Trees ko aise number do ki har subtree ek block ho aur har depth ke numbers sorted list me rakho, phir do binary search jawab de dete hain. Agar v length L ke loop par hai, to depth d wala start jiska root position p par hai, d ≤ k hone par position p + (k - d) par hota hai. To start tab match karta hai jab (p - d) mod L, (v ki position - k) mod L ke barabar ho. Starts ko is value se group karo, depths sorted rakho aur k tak wale gino.

## Code likho

Input padho, `countPulses` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:how-many-test-pulses-meet-at-t-run]]

Time complexity O(n + q log n) hai aur extra space O(n) hai.

Aam galti: ye bhoolna ki k se gehra start abhi loop tak pahuncha hi nahi.

**Loop me ghusne ke baad sirf phase p - d maayne rakhta hai.**
