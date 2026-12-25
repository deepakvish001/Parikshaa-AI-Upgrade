## Samasya

**Har visit ke liye sabse chhoti reach batao jo kam se kam `need` litre de, ya `-1`.**

```text
Input       Output
5 3         1
4 0 3 5 2   2
1 2         -1
2 3
3 4
4 5
3 7
3 9
3 100
```

Kuen 3 par reach 0, 1 aur 2 se 3, 8 aur 14 litre milte hain. To needs 7, 9 aur 100 ke jawab 1, 2 aur -1 hain.

## Samasya samjho

- Reach ke andar ka har kuan apna saara paani deta hai.
- Reach 0 matlab wahi kuan.
- Visits independent hain, to kuch khatam nahi hota.

> **Note:** `need` `10^15` tak ho sakta hai aur total paani `3 · 10^10` tak. Dono ko 64 bits chahiye.

## Hal tak pahuncho

### Example 1: beech ke kuen ke aaspaas do branches

Kuen `c` me 2 litre hain. Branch A me `c` se 1 pipe door 5 litre, branch B me `c` se 2 pipes door 7 litre. A wale kuen par tanker ho to reach 1 me A aur `c` aate hain: 7. Reach 3 me B bhi: 14. To 8 ki need ka jawab 3 hai.

**Kyun ye example?** Door wali branch tak distance beech se hokar jaati hai.

### Brute force

Tanker wale kuen se layer dar layer search badhao jab tak paani kaafi na ho. Door wali need poora tree ghoomti hai, kul lagbhag 450 million steps.

### Optimal

`r` badhne par andar ka paani kabhi nahi ghatta, to `r` ko binary search karo. `s` se `r` ke andar ke paani ke liye `s` ke upar ka har centroid `c` lo, jo `d` door hai: uske hisse ke `c` se `r - d` andar wale kuen jodo, aur `s` wali branch ke ghatao, wo neeche ginte hain. Har hisse aur branch ke distance wale prefix sums se har term ek lookup hai. Query lagbhag 15 binary search steps guna 15 centroids leti hai.

## Code likho

Input padho, `smallest_reach` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:nearest-radius-that-fills-tank-run]]

Time complexity O(n log n + q log² n) hai aur extra space O(n log n) hai.

Aam galti: `s` wali branch ko do baar ginna, ya search range ko pehle centroid ke neeche ki depth tak kaat dena.

**Ball sum sasta ho to sabse chhota radius ek binary search door hai.**
