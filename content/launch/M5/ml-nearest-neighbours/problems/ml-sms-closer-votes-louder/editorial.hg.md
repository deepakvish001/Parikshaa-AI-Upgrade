## Samasya

**`k` sabse paas ke message one over distance ke weight se vote dein, aur har folder ka share batao.**

```text
Input     Output
2         1 0.444444 0.555556 0.000000
4 2 3 3   0 0.500000 0.500000
0 2 1
3 4 0
4 3 0
9 9 2
0 0
3 1 3 2
7 1
7 0
8 0
7
```

Case 1 mein folder 0 ke paas teen mein se do vote hain, phir bhi wo haarta hai: dono 5 door hain aur milkar 0.4 dete hain, jabki distance 2 wala akela 0.5 deta hai.

## Samasya samjho

- Voters chunna aur unhe weight dena do alag steps hain.
- Share matlab weight divided by kul weight, isliye sabka jod 1 hai.
- Exact match baaki voters ko band kar deta hai.

> **Note:** Weights ke saath bada `k` kam nuksaan karta hai: door ki rows vote deti hain, par dheemi awaaz mein.

## Hal tak pahuncho

### Example 1: 6 digits wala naya SMS

Purani ginti 5 (folder 1), 8 (folder 0), 10 (folder 0), nayi ginti 6, `k = 3`. Distances 1, 2 aur 4 hain, weights 1, 0.5 aur 0.25. Folder 1 ke paas 1 hai aur folder 0 ke paas 0.75, kul 1.75. Shares 0.428571 aur 0.571429 hain: folder 1.

**Kyun ye example?** Saada vote do ke mukaable ek se folder 0 kehta.

### Brute force

Distance aur index ke Python pairs sort karo, phir loop mein weights jodo. Sahi hai, par 20,000 rows ko ek ek number karke dekhta hai.

### Optimal

Saari rows ki squared distances ek step mein nikaalo aur poore numbers rakho: tab distance theek tabhi 0 hai jab rows barabar hon. Stable sort ke baad pehle `k` rakho. Unmein koi 0 ho, to zero walon ka weight 1 aur baaki ka 0; warna one over root. Folder ke hisaab se weighted ginti kul weight deti hai.

## Code likho

Input padho, `folder_shares` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: Zero se bachne ke liye distance mein ek chhota sa number jod dena. Isse faisla nahi hota, bas chhup jaata hai, aur jawab tumhare chune number par tik jaata hai.

**Distance se divide karne se pehle tay karo ki exact match ka matlab kya hai.**
