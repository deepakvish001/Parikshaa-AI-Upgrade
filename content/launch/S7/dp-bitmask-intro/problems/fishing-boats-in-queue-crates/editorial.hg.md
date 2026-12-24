## Samasya

**Batao ki saare crate bhejne ke liye naavon ki line me kahan tak jaana padega.**

```text
Input   Output
2 3     2
4 3
5 3 4
```

4 kg ka crate naav 1 par fit hai, jo 5 utha sakti hai. 3 kg ka crate uske saath fit nahi, to use naav 2 leti hai.

## Samasya samjho

- `cap[b]` naav `b` ki seema hai, aur naavein isi order me nikalti hain.
- Naav khaali nikal sakti hai, aur khaali naavein bhi number me ginti hain.
- Jawab us aakhri naav ka number hai jis par koi crate hai.

> **Note:** Zyada se zyada 17 crate hain, to lode gaye crates ke zyada se zyada 131072 set hain.

## Hal tak pahuncho

### Example 1: chhoti pehli naav

5 aur 2 kg ke crate lo aur 3, 6 aur 5 kg ki naavein. Naav 1 sirf 2 kg wala le sakti hai. Phir naav 2, 5 kg wala le sakti hai. Jawab 2 hai. Dono ko naav 2 par bhejna mumkin nahi, kyunki 7, 6 se zyada hai.

**Kyun ye example?** Pehli naav sirf halke crate ke kaam ki hai, to lodne ka order maayne rakhta hai.

### Brute force

Har crate ke liye har naav aazmao. 100 naavon aur 17 crate me ye kisi bhi computer ke bas se bahar hai.

### Optimal

Crates ko lodne ke order me socho. Lode gaye set ke liye wo haalat behtar hai jisme abhi wali naav pehle ki ho, ya naav same ho aur bojh kam. Isliye `dp[mask]` sirf sabse chhota joda `(boat, load)` rakhta hai. Crate jodne ke liye fit ho to isi naav par rakho. Warna agli naav par jao jo use utha sake; ye pehle se bani table se milti hai.

## Code likho

Input padho, `lastBoat` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:fishing-boats-in-queue-crates-run]]

Time complexity O(2^n · n + n · k) hai aur extra space O(2^n + n · k) hai.

Aam galti: naavon ko sabse bhaari crate se pehle bharna. Halke crates ka joda naav ko poora bhar sakta hai.

**Jab do jawab muqabla karein, to sahi order me compare hone wala joda hi poori state ban sakta hai.**
