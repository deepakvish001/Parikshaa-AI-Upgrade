## Samasya

**Clinic se nikalne ka sabse der wala samay dhoondo, jab kisi branch me dobara ghusna mana hai aur har deadline poori karni hai.**

```text
Input    Output
5        3
1 3 20
1 1 15
2 2 8
1 2 30
```

Sample 1 me farm 2 wali branch ka aana-jaana 10 minute hai aur usme safar ke minute 3 tak ghusna padta hai. Farm 3 aur 5 wali branches chhoti hain aur ruk sakti hain. Isliye jawab 3 hai.

## Samasya samjho

- Tape ka matlab hai har branch ek hi baar me poori hoti hai.
- Andar ka order kuch bhi ho, branch ka aana-jaana utna hi lamba hai: uske raaston ke jod ka double.
- Parent ke liye bas branch ke upar wale sire par aakhri possible arrival matter karta hai.

> **Note:** Aakhri branch se lautna zaroori nahi, lekin uske baad koi deadline nahi, to uski wapsi ginne se nuksaan nahi.

## Hal tak pahuncho

### Example 1: clinic par do branches

Ek branch ka aakhri departure 29 aur aana-jaana 2 hai. Doosri ka aakhri departure 21 aur aana-jaana 20. Order keys 31 aur 41 hain, to chhoti pehle jaati hai aur lambi 2 baad shuru hoti hai: jawab min(29, 21 - 2) = 19.

**Kyun ye example?** Jis branch ka aakhri departure pehle hai, use pehle visit karna sahi nahi.

### Brute force

Tape ka niyam maanne wala pehli visits ka har order aazmao. 15 farms ke star me hi 10^11 se zyada orders hain.

### Optimal

Kisi jagah ke liye `latest` wo aakhri arrival hai jo ab bhi chalta hai, aur `tour` uske neeche ka aana-jaana. Child branch `latest[c] - w[c]` se der se shuru nahi ho sakti aur `tour[c] + 2·w[c]` chalti hai. Children ko in dono ke jod se order karo, aur start limit minus ab tak laga samay ka minimum lo. Jagah ki apni deadline se bhi cap karo. `p_i < i` hai, to `n` se `1` tak ka loop children ko pehle dekhta hai.

## Code likho

Input padho, `latestStart` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:taped-tracks-latest-start-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: Branches ko sirf deadline se sort karna, unki lambai ke bina.

**Har subtree ko ek job banao, phir jobs ko schedule karo.**
