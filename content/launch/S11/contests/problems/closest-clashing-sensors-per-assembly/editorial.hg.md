## Samasya

**Har subtree me aise do nodes ka sabse paas wala pair nikalo jinki frequencies ka farak zyada se zyada K ho.**

```text
Input               Output
6 2                 2 2 -1 -1 -1 -1
50 30 31 10 11 70
1 1 2 2 3
```

Module 2 ko apne do children me frequency 10 aur 11 milti hain. Root ko modules 2 aur 3 bhi dikhte hain, phir 2 cable door.

## Samasya samjho

- `v` ki assembly ka pair ya kisi ek child ke andar hai, ya `v` se guzarta hai.
- `v` se guzarte hue doori `depth[x] + depth[y] - 2·depth[v]` hai.
- To har `x` ke liye frequency range me sirf sabse kam depth wala partner chahiye.

> **Note:** `v` ki value kisi bhi child ki value se kabhi badi nahi hoti.

## Hal tak pahuncho

### Example 1: door wali frequency upar baithi hai

K = 5 lo. Ek side me frequency 104 depth 1 par aur 102 depth 3 par hai. 101 wala naya module aata hai. Sabse paas frequency 102 hai, par 104 bhi 5 ke andar hai aur kaafi upar hai, to wahi chhota cable deta hai.

**Kyun ye example?** Isse dikhta hai ki sorted set ka predecessor aur successor kaafi nahi; range minimum chahiye.

### Brute force

Har assembly me modules ke saare pairs compare karo. 50000 modules ki chain me billion se zyada pairs hain.

### Optimal

Modules ko `n` se 1 tak chalo, to children parent se pehle aate hain. Har assembly frequencies par ek dynamic segment tree rakhti hai jisme sabse chhoti depth hoti hai, aur modules ki list. Child parent se jude to dono me se badi rakho, aur chhoti ke har module `x` ke liye badi se `[f[x] - K, f[x] + K]` ki minimum depth poochho. Phir merge karo. `v` ko khud daalte waqt pehle query karo. Har module kam se kam dugni badi list me jaata hai, to zyada se zyada log n baar. Same side ke pairs lambi doori dete hain, to minimum ko nuksaan nahi.

## Code likho

Input padho, `closestClash` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:closest-clashing-sensors-per-a-run]]

Time complexity O(n log² n) hai aur extra space O(n log n) hai.

Aam galti: har side par sirf sabse paas wali frequency dekhna. Best partner poori range me sabse kam depth wala hai.

**Chhote ko bade me merge karo, aur padosi nahi balki range ka sawaal poochho.**
