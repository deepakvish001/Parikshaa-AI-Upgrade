## Samasya

**Khule aur band din chuno taaki har stretch ki lambai legal ho aur total kamaai sabse badi ho.**

```text
Input         Output
6 1 2 1 1     22
5 4 1 6 7 2
```

Band stretch theek 1 din ka aur khula stretch zyada se zyada 2 din ka hai, to khula, khula, band, khula, khula, band chaaron bade din bacha leta hai.

## Samasya samjho

- Stretch poora run hota hai, isliye do khule stretches kabhi chipakte nahi.
- Aakhri stretch bhi legal hona chahiye, isliye jawab sirf din n par khatam hone wali states se lo.
- Koi plan na ho to `-1` print karo.

> **Note:** Kamaai kabhi negative nahi hai, par limits tumse achhe din band karwa sakti hain.

## Hal tak pahuncho

### Example 1: theek do din ka aaraam

4 din lo jinki kamaai 0, 0, 9, 9 hai aur har stretch theek 2 din ka. Band, band, khula, khula se 18 milte hain. Khule din se shuru karne par 0 milta.

**Kyun ye example?** Isse dikhta hai ki plan band stretch se bhi shuru ho sakta hai, aur kism ka kram sum badal deta hai.

### Brute force

Khule aur band dinon ke saare 2^n patterns try karo aur runs check karo. n = 25 ke aas paas ye namumkin ho jaata hai.

### Optimal

`work[i]` pehle i dinon ka best total jab din i khule stretch ko khatam kare, aur `rest[i]` band ke liye. `work[i]`, j = i-b se i-a tak `rest[j] + pre[i] - pre[j]` ka maximum hai. `rest[i]`, j = i-d se i-c tak `work[j]` ka maximum hai. Dono windows aage khisakti hain, to har ek ki ghatti hui deque rakho. Impossible states deque me jaati hi nahi.

## Code likho

Input padho, `bestEarning` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:tailor-shop-work-and-rest-stre-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: impossible state ko 0 maan lena. Tab tute hue plan jeet jaate hain aur `-1` kabhi print nahi hota.

**Pichhli states ki sliding range wala transition deque hai, bas key i par depend na kare.**
