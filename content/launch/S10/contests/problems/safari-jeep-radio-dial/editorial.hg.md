## Samasya

**Camp 1 se camp n tak sabse kam minute me jao, driving aur dial ghumana dono gin kar.**

```text
Input      Output
4 4 3      14
1 2 5 1
2 4 5 10
1 3 4 3
3 4 10 3
```

Dial 3 par shuru hota hai, to camp 3 wale raaste me koi turn nahi lagta, jabki camp 2 wale raaste me do bade turn lagte hain.

## Samasya samjho

- Dial wahin rehta hai jahan chhoda tha, to sirf camp se haalat pata nahi chalti.
- Ek camp par hazaron tracks ho sakte hain, har ek ka apna channel.
- Dial sirf us camp ke tracks ke channels par kaam ka hai.

> **Note:** Time lagbhag 10^13 tak ja sakta hai, to 64 bits chahiye.

## Hal tak pahuncho

### Example 1: kai channels se hokar ek turn

Ek camp par channels 2, 5 aur 11 ke tracks hain aur tum 2 par aaye. 11 par ghumane ka kharch 9 hai. Chain me 2 se 5 ke 3 aur 5 se 11 ke 6, milakar 9. Isliye 2 se 11 ka seedha edge chahiye hi nahi.

**Kyun ye example?** Isse dikhta hai ki sorted kram me padosiyon ke links har turn ka sahi kharch de dete hain.

### Brute force

Har camp aur aane wale channel ka best time rakho aur saare tracks tab tak relax karo jab tak kuch na badle. Sahi hai par bade park par bahut zyada time leta hai.

### Optimal

State ek camp aur uske kisi track ka channel hai, saath me start state (1, s). Zyada se zyada 2m + 1 states hain. Channel c wala track state (u, c) aur state (v, c) ko driving time se jodta hai. Ek camp ke andar channels sort karo aur har ek ko agle se unke difference se jodo. (1, s) se Dijkstra chalao aur camp n ke pehle state par ruk jao.

## Code likho

Input padho, `quickestDrive` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:safari-jeep-radio-dial-run]]

Time complexity O(m log m) hai aur extra space O(n + m) hai.

Aam galti: camp par har aane wale channel ko har jaane wale track se jodna, jo vyast camp par quadratic hai.

**Jab badalne ka kharch line par doori ho, to saare pairs ki jagah ek sorted chain kaafi hai.**
