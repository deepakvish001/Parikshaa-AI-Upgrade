## Samasya

**k tickets nikalne aur dono sire kaatne ke baad expected prize nikalo.**

```text
Input        Output
5 4          3
1 2 4 7 11
```

1, 2, 4, 7, 11 me se 4 nikalte hain. Har number ko ek baar chhodne par prize 3, 3, 5, 2 aur 2 aate hain, to average 3 hai.

## Samasya samjho

- Theek ek sabse chhota aur ek sabse bada ticket hataya jaata hai.
- Baaki k - 2 tickets bachte hain, aur unka spread prize hai.
- k = 3 me prize hamesha 0 hai.

> **Note:** Spread apne andar aane wale sorted steps ka jod hota hai.

## Hal tak pahuncho

### Example 1: k = 4 ke saath chaar sorted numbers

2, 3, 8, 9 aur k = 4 lo. Ek hi set hai. 2 aur 9 kaatne ke baad prize 8 - 3 = 5 hai. Sirf 3 se 8 wale step ke dono taraf do tickets hain.

**Kyun ye example?** Isse dikhta hai ki bahar wale steps kabhi nahi ginte.

### Brute force

k tickets ka har set try karo. Bade n me sets ki ginti bahut hi badi hai.

### Optimal

Numbers sort karo. Position i aur i+1 ke beech ka step prize ke andar tab hai jab uske neeche kam se kam 2 aur upar kam se kam 2 nikle tickets hon. Saare C(n,k) sets lo aur neeche 0 ya 1 wale, aur upar 0 ya 1 wale hata do. k kam se kam 3 ho to ye dono group overlap nahi karte. Chaudai times achhe sets jodo, phir C(n,k) se divide karo.

## Code likho

Input padho, `expectedPrize` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:lottery-prize-after-striking-e-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: sabse chhote number ki har copy kaat dena, ya ek taraf theek ek ticket wala case bhool jaana.

**Sets ko follow mat karo; har sorted step se poochho ki kitne sets use use karte hain.**
