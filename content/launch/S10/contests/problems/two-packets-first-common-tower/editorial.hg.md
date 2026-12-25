## Samasya

**Wo pehla second batao jab do pings, jinme doosra der se banta hai, ek hi tower par hon.**

```text
Input         Output
6 5           -1
2 3 4 2 3 6   1
1 5 0         2
1 4 0         -1
1 5 1         3
6 1 3
2 2 3
```

Sawaal 3 me pehle second me akela ping A 1 se 2 par jaata hai. B tower 5 par banta hai. Ek second baad dono tower 3 par hain, to jawab 2 hai.

## Samasya samjho

- Har tower ka theek ek `next` hai, to ping ka raasta ek hi hai.
- Milna matlab ek hi second par ek hi tower.
- Jawab second 0 se gina jaata hai, second `d` se nahi.

> **Note:** `d` 10^9 tak ho sakta hai, isliye ek ek second chalna mumkin nahi.

## Hal tak pahuncho

### Example 1: loop par do pings

Towers 1, 2, 3 ek loop hain. A 1 se chalta hai aur B bhi 1 se, d = 2. Second 2 par A tower 3 par hai aur B tower 1 par. Uske baad wo do jagah door hi rehte hain, to jawab -1 hai. d = 3 ho to jawab 3 hai.

**Kyun ye example?** Isse dikhta hai ki loop par sirf sahi delay hi do pings ko milata hai.

### Brute force

A ko second d tak le jao (poore loop chhodkar), phir dono ko saath chalao. Har sawaal me karib n steps lag sakte hain, kul ek billion se zyada.

### Optimal

Ek table banao jisme `up[j][u]` wo tower hai jahan `u` se 2^j seconds me pahunchte hain. `d` ke bits se A ko `d` kudao. Ab dono saath chalte hain, aur ek baar ek tower par aaye to alag nahi hote. Agar 2^16 seconds baad bhi (jo loop tak ke kisi bhi raaste se lamba hai) alag hain, to jawab -1. Warna 2^15 se 1 tak jumps try karo aur har wo jump lo jiske baad wo alag rahen. Ek second aur unhe mila deta hai.

## Code likho

Input padho, `meetTimes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-packets-first-common-tower-run]]

Time complexity O((n + q) log d) hai aur extra space O(n log d) hai.

Aam galti: B ko bhi `d` aage badhana, ya jawab me `d` jodna bhool jaana.

**Jab "saath" kabhi wapas "alag" nahi banta, to binary lifting pehla aisa pal dhoondh leti hai.**
