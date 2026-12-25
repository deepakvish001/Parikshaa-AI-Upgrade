## Samasya

**Ek gali par ramp ke saath wo sabse chhota stamina batao jisse kam se kam `p` boriyan pahunchein.**

```text
Input     Output
4 3 3     7
2 0 1 0
0 1 0 2
1 2 5
3 4 7
2 3 9
```

x = 7 par groups {1, 2} aur {3, 4} 1-1 bori bhejte hain. 2-3 par ramp ek group banata hai jisme 3 porters aur 3 maangi boriyan hain, to jawab 7 hai.

## Samasya samjho

- Jude hue stalls ka group apne porters aur maangi boriyon me se chhota number pahunchata hai.
- Ramp zyada se zyada do groups jodta hai.
- Bada `x` har khuli gali ko khula rakhta hai, to kabhi kam nahi pahunchata.

> **Note:** Ramp ka fayda joined group ka size nahi hai. Wo joined group ki delivery me se dono ki alag delivery ghata kar milta hai.

## Hal tak pahuncho

### Example 1: ek taraf porters, doosri taraf dukaanein

Teen stalls: porters 4, 0, 1 aur maang 0, 1, 5. Galiyan band hon to stall 3, 1 bori bhejta hai. 1 se 2 ka ramp 1 jodta hai. 1 se 3 ka ramp porters 5 aur maang 5 banata hai, to 5 jaati hain aur 4 judti hain.

**Kyun ye example?** Isse dikhta hai ki ramp fayde se chunna hai.

### Brute force

Har stamina chhote se aazmao, aur har gali ko ramp bana kar nayi search karo. Kharch lagbhag m guna m guna n hai, bahut slow.

### Optimal

`x` ke saath delivery sirf badhti hai, to 0 aur sorted chadhaiyon par binary search karo. Ek `x` ke liye khuli galiyan disjoint set se jodo, har group ke porters aur maang jodo, aur chhote values add karo. Phir har wo gali ek baar dekho jiske sire alag groups me hain, fayda O(1) me nikalo aur sabse bada rakho. Har test O(n + m) hai.

## Code likho

Input padho, `leastStamina` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:porters-reach-shops-one-steep-run]]

Time complexity O((n + m) log m) hai aur extra space O(n + m) hai.

Aam galti: ramp sabse halki band gali par lagana, ya bhoolna ki jawab 0 ho sakta hai.

**Ek free edge check karna sasta hai: sabko groups ke saath aazmao.**
