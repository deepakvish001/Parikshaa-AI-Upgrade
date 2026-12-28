## Samasya

**`M` rounds ke baad har leaf ka gap nikalo, aur wo pehla round jiske baad gap kaafi chhota hai.**

```text
Input         Output
1             4.500000000 -1.562500000
2 0.5 2 2 1   8 3
8 -4
2 6
```

Leaf 1 har round mein apne gap ka teen chauthai rakhti hai, isliye do rounds mein 8 se 4.5 bachta hai. Leaf 2 mein zyada khet hain aur wo sirf 5/8 rakhti hai.

## Samasya samjho

- Leaves ek doosre ko nahi chhooti: har ek ka apna bachne wala hissa hai.
- Gap ka sign kabhi nahi badalta, kyunki ek round mein zyada se zyada poora gap hi jaata hai.
- `need` ka `M` se koi rishta nahi.

> **Note:** Bahut khet hon to brake $\lambda$ ka asar na ke barabar hai aur leaf lagbhag poore rate se chalti hai. Ek khet wali leaf dheere chalti hai, isliye ek ajeeb khet model ko jaldi nahi kheench sakta.

## Hal tak pahuncho

### Example 1: ek dheemi leaf

Leaf mein 1 khet, gap 10, rate 0.5 aur lambda 4. Jaane wala hissa 0.5 · 1 / 5 = 0.1 hai. Gaps 10, 9, 8.1, 7.29 hain. 1 se neeche aane ke liye 0.9 ki power zyada se zyada 0.1 chahiye: log 0.1 / log 0.9 = 21.85, isliye 22 rounds.

**Kyun ye example?** Har baar dasva hissa jaata hai, isliye har step mann mein jaancha ja sakta hai.

### Brute force

Har round chalao. Ek million million rounds aur 20,000 leaves par ye kabhi khatam nahi hoga.

### Optimal

Gaps ka sum $n g$ hai, isliye ek round $p = \text{rate} \cdot n / (n + \lambda)$ hissa hataata hai aur $g (1 - p)$ chhodta hai. Yahi phir hota hai, isliye `M` rounds ke baad $g (1 - p)^M$ bachta hai. Ise `M` guna $1 - p$ ke log ke exponential se nikalo. `need` ke liye limit bata size ke log ko $1 - p$ ke log se divide karo aur upar round karo. Closed leaf ko 0 chahiye, aur $p = 1$ ko 1.

## Code likho

Input padho, `gap_after` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(K) hai aur extra space O(K) hai.

Aam galti: $1 - p$ ko round hone ke baad uska log lena. $p$ agar 0.00000000001 ke paas ho to jawab hazaaron rounds galat aata hai.

**Har round same hissa bachta hai, isliye rounds ek power ban jaate hain.**
