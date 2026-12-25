## Samasya

**Lamp ke moves gino aur ek counter ka sabse lamba run nikaalo.**

```text
Input   Output
3 3     3 2
1 2 5
3 4 8
```

Kram me calls hain dosa, dosa, paratha, paratha, dosa, paratha. Counter 3 baar badalta hai, aur ek counter ke sabse lambe block me 2 calls hain.

## Samasya samjho

- Calls token number ke hisaab se hoti hain, list me jagah ke hisaab se nahi.
- Move ka matlab hai paas-paas ki do calls jo alag counters ki hon.
- Run ek counter ki calls ka block hai jiske beech me koi aur call nahi.

> **Note:** Numbers ke beech ke gaps se fark nahi padta. Sirf kram matter karta hai.

## Hal tak pahuncho

### Example 1: aakhir me ek lamba run

Dosa tokens 4 aur 9 lo, aur paratha tokens 6, 11, 12, 15. Calls hain 4 (dosa), 6 (paratha), 9 (dosa), 11, 12, 15 (paratha). Lamp 3 baar move karta hai. Aakhri teen calls 3 ka run hain.

**Kyun ye example?** Sabse lamba run aakhri wala hai. Agar run sirf lamp ke move par milaya jaaye to ye chhoot jaata hai.

### Brute force

Saare tokens counter ke saath ek list me daalo, sort karo, aur har start se tab tak chalo jab tak counter same ho. Ye walk kareeb 10^10 steps le sakta hai.

### Optimal

Dono lists pehle se sorted hain. Har list me ek index rakho. Dono tokens me se chhota agla bulaya jaata hai; ek list khatam ho jaaye to doosri se lo. Counter pehle jaisa ho to run me 1 jodo. Nahi to ek move gino aur run ko 1 karo. Har call ke baad run ko longest se milao.

## Code likho

Input padho, `lampReport` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:canteen-two-counters-token-lam-run]]

Time complexity O(n + m) hai aur extra space O(1) hai.

Aam galti: tokens ko text ki tarah rakhna, jisse "10", "9" se pehle aa jaata hai.

**Do sorted lists do indices se ek ban jaati hain.**
