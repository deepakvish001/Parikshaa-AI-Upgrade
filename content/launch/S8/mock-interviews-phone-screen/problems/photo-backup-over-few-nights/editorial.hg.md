## Samasya

**Wo sabse chhota night cap batao jisse saari videos kram me `d` raaton me chali jaayein, har raat zyada se zyada `L` videos.**

```text
Input            Output
5 3 2            80
40 30 20 60 30
```

Cap 80 par raatein 70, 80 aur 30 ki hain. Cap 79 par 60 wali video pichhli 20 ke saath nahi ja sakti, to chauthi raat lagti hai.

## Samasya samjho

- Videos apne kram me rehti hain aur kabhi kaati nahi jaatin.
- Raat ki do limits hain: total size aur videos ki ginti.
- Raat khaali reh sakti hai, to `d` se kam raatein bhi theek hain.

> **Note:** Cap sabse badi video se chhota kabhi nahi ho sakta.

## Hal tak pahuncho

### Example 1: file limit ka asar

`d = 2`, `L = 2` aur sizes 8, 1, 1, 1 lo. Sirf size dekho to cap 8 chalta: raatein `8` aur `1 1 1`. Par raat me sirf 2 videos ja sakti hain, to raatein `8 1` aur `1 1` hongi, aur cap 9.

**Kyun ye example?** Yahi case hai jahan `L` bhoolne se galat number aata hai.

### Brute force

Har raaton ki ginti ke liye aakhri raat ki har length aazmao aur best lo. Ye karib `d · n · L` steps hain, limit se bahut zyada.

### Optimal

Cap tay ho to har raat jitna ho sake bharne se sabse kam raatein lagti hain, kyunki video ko baad ke liye chhodne se faayda nahi. Bada cap kabhi zyada raatein nahi maangta, to chalne wale caps total tak ek range banate hain. Us par binary search karo. Pehle `n ≤ d · L` check karo, warna koi cap nahi chalega.

## Code likho

Input padho, `smallestCap` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:photo-backup-over-few-nights-run]]

Time complexity O(n log S), S is the total size hai aur extra space O(1) hai.

Aam galti: sizes `int` me jodna; total 10^14 tak ja sakta hai.

**Jab bada jawab hamesha aasaan ho, to sabse chhota chalne wala dhoondho.**
