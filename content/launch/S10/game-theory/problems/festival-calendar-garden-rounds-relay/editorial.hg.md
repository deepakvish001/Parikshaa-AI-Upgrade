## Samasya

**Har din-range ke liye batao Meera jeet-ti hai ya nahi.**

```text
Input     Output
4 3 4 3   100
1 2
2 3
1 4
2 3 1 2
1 1
2 2
1 3
```

Din 1, 2 aur 3 flip, keep aur hamesha jeet hain. To din 1 se 3 me Meera haarti hai.

## Samasya samjho

- Atka player turant bahar nahi hota: agla din shuru hota hai.
- Jump ke baad wahi player chalta hai.
- Sirf range ka aakhri din game khatam kar sakta hai.

> **Note:** Akela ek din jeetne ka apne aap koi matlab nahi.

## Hal tak pahuncho

### Example 1: ek raasta

Kyaari 1 aur 2 ke beech ek raasta lo, aur teen din jo sab kyaari 1 se shuru hon. Har din ek move hai. Kul teen moves, to aakhri Meera chalti hai aur jeet-ti hai.

**Kyun ye example?** Ek raaste me har din result ulta karta hai, jo sabse chhota dilchasp case hai.

### Brute force

Har sawaal ke liye r se l tak har din bagicha dobara solve karo. Ye q guna d guna bagiche ka size hai, bahut slow.

### Optimal

Peeche se chalo. Din i ko baad ke dinon se sirf ek bit chahiye: jiski baari hai wo unhe jeet-ta hai ya nahi. Atki kyaari wahi bit leti hai. To har kyaari dono bit values ke liye ek saath, 2-bit code me, nikaalo: atki kyaari bit rakhti hai, baaki jeet-ti hai agar koi agli kyaari haarti ho. Har din constant jeet, constant haar, keep ya flip hai. Range me l se pehla constant din dhoondo. Uski value se shuru karo, na ho to haar se, aur usse pehle har flip din par ulta karo.

## Code likho

Input padho, `relayWinners` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:festival-calendar-garden-round-run]]

Time complexity O(n + m + d + q) hai aur extra space O(n + m + d) hai.

Aam galti: dinon ki Grundy values jodna. Boards saath-saath nahi khele jaate, to values judti nahi.

**Boards kram se hon to har board ek bit ka function hai, aur functions compose hote hain.**
