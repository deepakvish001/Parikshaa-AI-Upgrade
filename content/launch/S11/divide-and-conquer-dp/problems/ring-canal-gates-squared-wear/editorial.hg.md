## Samasya

**Kheton ki ring ko k stretches me aise kaato ki water totals ke squares ka sum sabse chhota ho.**

```text
Input     Output
4 2       32
3 1 1 3
```

Total 8 hai, to best do gates 4-4 lete hain. Iske liye stretch 3, 1 aur stretch 1, 3 chahiye, yaani 32.

## Samasya samjho

- Gate ki cost uski poori stretch ke paani ka square hai.
- Stretches non-empty hain aur khet n se khet 1 par ghoom sakti hain.
- Theek k gates bante hain.

> **Note:** Block sum ka square Monge hai: line DP ka best aakhri cut sirf right jaata hai.

## Hal tak pahuncho

### Example 1: wrap se farak padta hai

Paani 3 9 3 1 aur 2 gates. Line me do hisse 3 aur 13, 12 aur 4, ya 15 aur 1 hote hain, to best ghisaai 144 + 16 = 160 hai. Ring par 9 akela stretch ban sakta hai aur 3, 1, 3 ghoom kar doosra: 81 + 49 = 130.

**Kyun ye example?** Isse dikhta hai ki list ke end ke paar wali stretch jeet sakti hai.

### Brute force

Saare n starts aur har ek par poora DP: n = 10000 par bahut slow.

### Optimal

Khet 1 se shuru line ko divide and conquer se solve karo aur uske cuts yaad rakho. Kisi best ring split ka ek gate khet 1 aur pehle cut c1 ke beech hota hai. Start c1 bhi solve karo. Start aage badhne par best cuts sirf aage jaate hain, to beech ke start ka har cut dono siron ke cuts ke beech hota hai. Dono halves par recurse karo. Recursion ka har level ring par lagbhag ek pass leta hai.

## Code likho

Input padho, `leastWear` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:ring-canal-gates-squared-wear-run]]

Time complexity O((n + k · log n) · log n · log n) after the first DP of O(k · n log n) hai aur extra space O(k · n) hai.

Aam galti: sirf seedhi line solve karna.

**Monge cost wali ring me starting point par bhi divide and conquer karo.**
