## Samasya

**Booth ke niyam follow karo aur batao har voter kab vote khatam karta hai.**

```text
Input       Output
6 3 1 2 4   3 6 16 13 -1 33
0 0 10
1 1 10
1 1 20
2 0 9
3 0 2
30 1 0
```

Doosre vote ke baad wali jaanch minute 10 tak chalti hai. Usse pehle aakhri vote senior ka tha aur `k` 1 hai, to ab doosri line ki baari hai.

## Samasya samjho

- `a[i]` arrival hai, `s[i]` line, `w[i]` sabr.
- Voter ko minute `a[i] + w[i]` tak (us minute par bhi) liya ja sakta hai.
- Ghar jaane wala voter vote me nahi gina jaata.

> **Note:** Niyam kai hain par har ek chhota hai. Unhe statement wale order me likho.

## Hal tak pahuncho

### Example 1: seniors aur koi aur nahi

`k = 2`, `d = 2` lo, teen seniors aur ek doosra voter, sab minute 0 par maujood. Do seniors 2 aur 4 par khatam karte hain. Ab doosri line: minute 6. Ginti phir se shuru, aur teesra senior 8 par khatam karta hai.

**Kyun ye example?** Isse dikhta hai ki doosra voter saare seniors ke khatam hone ka intezaar nahi karta.

### Brute force

Har vote se pehle saare voters dekho ki kaun intezaar me hai. Ye `n` guna `n` hai, 30000 voters ke liye lagbhag 900 million baar dekhna.

### Optimal

Machine ki haalat tabhi badalti hai jab wo free hoti hai, to ghadi ko vote se vote par le jao. Arrivals me ek pointer aur do queues rakho. Choice se pehle `a[i] ≤ T` wale har voter ko push karo. Phir har queue ke aage se gaye hue voters pop karo. Queue ke andar phansa gaya hua voter reh sakta hai: ghadi sirf aage badhti hai, to wo baad me pop ho jayega. Niyam se chuno, lagataar seniors ki ginti update karo, vote gino, aur har `m`-ve ke baad `r` jodo. Dono queues khaali hon to ghadi agle arrival par set karo.

## Code likho

Input padho, `boothTimes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:one-machine-two-voter-lines-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: senior ko `k` me tabhi ginna jab koi aur intezaar me ho. Niyam pichhle votes ki baat karta hai, chahe koi bhi intezaar me ho.

**Lambe simulation me steps ka order theek waisa rakho jaisa likha hai, aur dead entries lazily hatao.**
