## Samasya

**Wo do ishaare dhoondo jinki roshni jud kar har photo banati hai.**

```text
Input                                                                                                                                                                                                                                                              Output
1                                                                                                                                                                                                                                                                  0 1
6019 0 7 3 1 2                                                                                                                                                                                                                                                     1 2
2 -0.03 -0.00 0.05 0.05 0.05 0.08 0.08 -0.04 0.00 0.09 0.42 0.42 0.19 0.12 0.06 0.17 0.37 1.28 0.91 0.48 0.21 0.02 0.36 1.25 1.26 1.31 0.58 0.14 -0.01 0.07 0.41 1.29 0.86 0.55 0.18 0.01 0.05 0.20 0.44 0.45 0.23 0.16 0.08 0.04 0.06 0.12 0.13 0.21 0.23
0 0.14 0.23 0.21 0.27 0.22 0.24 0.27 0.17 0.16 0.30 0.69 0.66 0.31 0.21 0.18 0.28 0.69 1.85 1.31 0.68 0.22 0.16 0.68 1.84 1.89 1.85 0.87 0.31 0.14 0.28 1.07 1.84 1.34 0.53 0.25 0.17 0.20 0.65 0.90 0.67 0.34 0.18 0.12 0.15 0.17 0.25 0.20 0.22 0.22
1 -0.04 -0.01 0.05 0.06 0.04 0.06 0.11 -0.02 0.07 0.23 0.57 0.28 0.04 0.04 -0.02 0.35 0.74 1.10 0.31 0.14 0.00 0.01 0.38 1.13 1.10 1.11 0.31 0.02 -0.05 0.30 0.72 1.15 0.34 0.09 0.08 -0.03 0.06 0.36 0.26 0.07 0.04 -0.02 0.03 0.01 -0.01 0.03 -0.02 0.04 -0.04
0.18 0.16 0.20 0.21 0.13 0.10 0.12 0.18 0.28 0.59 1.32 0.74 0.19 0.08 0.21 0.97 1.73 2.98 1.27 0.52 0.15 0.26 1.14 2.89 2.95 2.86 1.08 0.20 0.28 0.79 1.94 2.98 1.32 0.57 0.19 0.26 0.38 1.08 1.16 0.64 0.25 0.18 0.27 0.28 0.32 0.26 0.28 0.28 0.24
0.31 0.29 0.29 0.30 0.25 0.17 0.16 0.28 0.30 0.58 1.23 0.93 0.32 0.18 0.28 0.72 1.37 3.12 1.74 0.84 0.21 0.27 1.12 3.15 3.08 3.00 1.17 0.17 0.26 0.56 1.34 3.02 1.76 0.90 0.14 0.17 0.24 0.58 0.93 0.76 0.18 0.08 0.19 0.12 0.17 0.19 0.11 0.11 0.08
```

Dono photos mein do do akele ishaaron ki roshni hai. Print hui jodiyan wahi hain jo lagbhag saari roshni samjhati hain.

## Samasya samjho

- Roshni jud jaati hai, isliye photo ek taakat guna ek ishaara plus doosri taakat guna doosra ishaara hai.
- Hatheli har ishaare mein hai aur kuch nahi batati.
- Dono khiladi apni apni tarah se ek cell khisak sakte hain.
- Maidan ki roshni ek jhuki chaadar hai jisme teen anjaan numbers hain.

> **Note:** Ek ek ishaare ko akele parakhna galat hai. Jo ishaara tez wale ke saath do ungliyan baantta hai, wo us kamzor ishaare se zyada dikhta hai jo sach mein wahan hai.

## Hal tak pahuncho

### Example 1: teen cells ki deewar

A = (1, 1, 0), B = (0, 1, 1) aur C = (1, 0, 0) lo. Photo (2, 2.5, 0.5) hai, yaani 2A + 0.5B. Akele mein A ka match 3.2, C ka 2.0 aur B ka 2.1 hai. Jodi mein A aur B kuch nahi chhodte, par A aur C kam se kam 0.25 ka squared error chhodte hain.

**Kyun ye example?** Isse dikhta hai ki sahi jodi photo ko poora samjhati hai, jabki B aur C ke akele match lagbhag barabar hain.

### Brute force

Photo se sabse achha akela ishaara nikaalo aur bache hue mein sabse achha ishaara dhoondo. Ye chhota hai aur pass hota hai, par pehla kadam galat ho to sudhar nahi sakta.

### Optimal

Saari rows se constant, daayein aur neeche badhne wali roshni project karke nikaalo. Har ishaare ki photos ka average lo, nau khiski copies banao, phir se project karo aur lambai 1 karo. Har photo ka har copy se match ek baar nikaalo. Tab ek jodi kitni energy samjhati hai, uske liye sirf do match aur dono copies ka overlap chahiye, isliye saari jodiyan ek array formula hain. Ek hi ishaare ki jodi aur negative taakat chhod do.

## Code likho

Input padho, `read_two_signs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * (9k)^2 + (9k)^2 * side^2) hai aur extra space O((9k)^2) hai.

Aam galti: Templates ko khiskana par jhuki roshni bhool jaana. Tab deewar ka roshan hissa ungliyon jaisa dikhta hai.

**Jab signals judte hain, to sum ki tulna sum se karo.**
