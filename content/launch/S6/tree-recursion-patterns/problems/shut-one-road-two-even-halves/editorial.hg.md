## Samasya

**Ek sadak aisi band karo ki gaon ke do groups jitne ho sake barabar hon, aur farak batao.**

```text
Input                 Output
7                     20
10 20 30 5 15 -1 40
```

Saare gaon milakar 120 log hain. Gaon 30 ke neeche wale group me 70 aur baaki me 50 hain. Koi doosri sadak 20 se behtar nahi.

## Samasya samjho

- Har number ek gaon ke logon ki ginti hai.
- Sadak band karne se ek gaon apne neeche ke sab ke saath kat jaata hai.
- Jawab farak hai, to kabhi negative nahi.

> **Note:** Ek sadak band karni hi hai, chahe groups bahut asamaan ho jaayein.

## Hal tak pahuncho

### Example 1: ek chhoti line jiska ant bada hai

`6 2 -1 9` lo. Gaon ek line banate hain: 6, phir 2, phir 9, aur total 17 hai. 9 ke upar kaatne par 9 aur 8 milte hain, farak 1. 2 ke upar kaatne par 11 aur 6, farak 5. Jawab 1.

**Kyun ye example?** Sabse achchi sadak neeche wali hai, district town ke paas wali nahi.

### Brute force

Har sadak ke liye uske neeche wale hisse me chalkar log jodo. 10^4 gaon ki lambi line me karib 5 * 10^7 jod lagte hain, jo Python me bahut slow hai.

### Optimal

Sadak se katne wala group ek poora subtree hai. Usme `total` me se `s` log hon, to farak `|total - 2 * s|` hai. Bottom-up walk har subtree sum ek baar deti hai: gaon ke apne log plus dono sides ke sum. Aakhri mila sum hi total hai. Baaki har sum par formula lagao aur sabse chhota rakho. Ye O(n) hai.

## Code likho

Input padho, `smallestGap` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:shut-one-road-two-even-halves-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: top gaon ko bhi option maan lena, jabki uske upar koi sadak nahi, ya sirf top wali sadkein aazmana.

**Tree ki koi edge kaatne se hamesha theek ek subtree alag hota hai.**
