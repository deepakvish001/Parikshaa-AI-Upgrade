## Samasya

**Aise khet chuno jinme koi do saath saath na hon aur paani zyada se zyada ho par `t` se kam ya barabar.**

```text
Input       Output
5 15        13
6 9 4 7 3
```

6, 9, 4, 7, 3 aur pump 15 par khet 1, 3 aur 5 se 13 banta hai. Koi allowed choice 14 ya 15 nahi deta.

## Samasya samjho

- Khet poora seencha jata hai ya bilkul nahi.
- Seenche hue khet kabhi padosi nahi hote.
- Theek `t` use karna allowed hai par zaroori nahi.

> **Note:** Niyam position ka hai, isliye kheton ko sort karna use tod dega.

## Hal tak pahuncho

### Example 1: chaar kheton ki line

8, 3, 4, 9 aur pump 13 lo. Khet 1 ke baad totals 0 aur 8. Khet 2 ke baad 0, 3 aur 8. Khet 3 par khet 1 ke totals me 4 jodo: 0, 3, 4, 8, 12. Khet 4 par khet 2 ke totals me 9 jodo: 9, 12 aur 17 aate hain, aur 17 zyada hai. Jawab 12.

**Kyun ye example?** Isse dikhta hai ki har step do khet peeche dekhta hai.

### Brute force

Kheton ka har allowed set try karo. 200 kheton par sets ki ginti 40 se zyada digits ki hai.

### Optimal

Set `i` me pehle `i` kheton se ban sakne wale totals rakho. Khet `i` sookha ho to set `i - 1` wahi chalta hai. Geela ho to khet `i - 1` sookha hai, to set `i - 2` ke har total me `w[i]` jodo. Dono milao. Sirf aakhri do sets chahiye, aur `t` se upar wale totals hata do. Jawab aakhri set ka sabse bada total hai.

## Code likho

Input padho, `mostWater` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:farm-pump-skip-neighbour-field-run]]

Time complexity O(n · t) (much less with bit operations) hai aur extra space O(t) hai.

Aam galti: pichhle khet ke set me jodna, jisse do padosi seench jaate hain.

**Padosi wala niyam ho to chunaav do step peeche wali state par banta hai.**
