## Samasya

**Do trains ke minutes se nikaalo ki har ek kitni baar late hai, dono saath kitni baar late hain, aur ye product se kitna door hai.**

```text
Input                 Output
1                     0.500000 0.500000 0.375000 0.125000
8 10
12 0 9 30 5 8 45 11
20 15 0 11 2 9 3 40
```

Har train 8 mein se 4 din late hai aur dono saath 8 mein se 3 din, isliye gap 0.375 - 0.25 = 0.125 hai.

## Samasya samjho

- Late ka matlab `limit` se zyada; limit ke barabar time par hai.
- "Dono" ka matlab usi ek din, alag alag dinon mein nahi.
- Gap ka sign rakhna hai, kyunki 0 se upar aur 0 se neeche ka matlab ulta hai.

> **Note:** Asli notes mein gap theek 0 lagbhag kabhi nahi aata, chahe trains independent hon. Kam dinon ka chhota gap kuch saabit nahi karta.

## Hal tak pahuncho

### Example 1: das din, limit 5 minute

Pehli train 10 mein se 5 din late hai aur doosri 10 mein se 4 din. Agar wo independent hoti, to dono 0.5 * 0.4 = 0.2 dinon mein late hoti, yaani 2 din. Notes mein aise 4 din hain, isliye gap 0.4 - 0.2 = 0.2 hai.

**Kyun ye example?** Doosri train ka har late din pehli ka bhi late din hai, saaf ishaara ki koi cheez unhe jodti hai, jaise paani se bhari ek hi patri.

### Brute force

Teen counters ke saath dinon par chalo: pehli late, doosri late, dono late. Phir `n` se divide karo. Kharch ek chakkar hai.

### Optimal

NumPy mein `first > limit` True aur False ka array hai, aur uska mean True ka hissa hai. Dono arrays ka `&` un dinon mein True hai jab dono late hain, isliye uska mean teesra chance hai. Ek product aur ek ghatana, kaam khatam.

## Code likho

Input padho, `late_together` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Teesra chance pehle do ke product se nikaalna. Isme wahi baat maan li jaati hai jo check karni thi, aur gap hamesha 0 aata hai.

**Independence ek daava hai jise check karna hai: jo dekha use product se milao.**
