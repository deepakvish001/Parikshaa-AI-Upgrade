## Samasya

**Rules aur tool change ke time ka dhyan rakhte hue tasks ko sabse kam workers me baanto.**

```text
Input      Output
3 0 10 3   2
4 4 3
1 2 1
```

Task 1 aur 3 ka tool same hai, to ek worker dono bina change ke karta hai. Task 2 doosre worker ko. Teeno ko kam se kam 11 seconds chahiye, jo 10 se zyada hai.

## Samasya samjho

- Rule sirf ye tay karta hai ki line me kya pehle aaye.
- Change time ek worker ke andar ke kram par depend karta hai.
- Naya worker bina kisi change ke shuru karta hai.

> **Note:** Workers ko ek ke baad ek padho to saare tasks ka ek kram milta hai jo rules maanta hai.

## Hal tak pahuncho

### Example 1: same set, do alag ant

`C = 10` aur `s = 4` me 3 aur 3 seconds ke tasks lo, tools A aur B. Ek worker dono kare to 3 + 4 + 3 = 10. Done set dono kram me same hai, par tool B wala agla task A ke baad aur B ke baad alag tarah fit hota hai. To last tool yaad rakhna padega.

**Kyun ye example?** Dikhta hai ki sirf tasks ka set kaafi kyun nahi.

### Brute force

Har kram try karo aur workers greedy bharo. Sahi hai, par 16 tasks ke lagbhag 2·10^13 kram hain.

### Optimal

Kram ek-ek task se banao. Aage sirf ye matter karta hai ki kaunse tasks ho chuke, aakhri tool, workers ki ginti, aur aakhri worker ka use hua time. Same set aur tool par kam workers wala pair kabhi bura nahi, aur barabar workers par kam time kabhi bura nahi. To `2^16 · 4` states me har ek ka ek pair rakho. State se har wo task jodo jiske zaroori tasks ho chuke hain. Change samet time `C` me aaye to aakhri worker ko, warna naye worker ko.

## Code likho

Input padho, `fewestWorkers` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:workbench-shifts-with-tool-cha-run]]

Time complexity O(2^n · n · K), K = 4 tools hai aur extra space O(2^n · K) hai.

Aam galti: har set ki ek value rakh kar tool bhool jana, ya naye worker par change charge karna.

**Jab kram sirf aakhri cheez se matter kare, to use state me jodo.**
