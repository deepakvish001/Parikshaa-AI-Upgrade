## Samasya

**Report ko theek karo taaki wo poore step ke size ki tulna poori layer ke size se kare.**

```text
Input          Output
1              -0.56246937 1
1 2 -0.9 0.2
2
4 0
0 3
0.5 0
```

Do moves log10(3 / 4) aur log10(0.5 / 5) hain. Unka mean -0.562469 hai, aur sirf doosra band ke bahar hai.

## Samasya samjho

- Step ke weights wahi hain jo usse pehle the.
- Sirf zeros wale steps, aur saare zero weights se shuru hone wale steps, mean aur ginti dono se bahar hain.
- Band log10 par hai, isliye -3 ka matlab hazaarwa hissa hai.

> **Note:** Theek training ka ek aam andaza -3 ke paas ka move hai. Usse bahut upar layer uchhalti hai, bahut neeche mushkil se seekhti hai.

## Hal tak pahuncho

### Example 1: ek bada aur ek chhota weight

Weights 3 aur 0.01 hain, aur step 0.04 aur 0.03 jodta hai. Step ka size 0.05 hai, layer ka 3.00002, isliye ratio lagbhag 0.0167 hai aur move -1.78. Weight by weight quotients 0.0133 aur 3 hain. Unka root mean square lagbhag 2.12 hai: move 0.33, wo bhi aisi layer se jo lagbhag sthir hai.

**Kyun ye example?** Ek chhota sa weight jawab ko sau guna se zyada badal deta hai.

### Brute force

Steps par seedhe loops se chalo, step ke aur weights ke squares jodo, phir weights badlo. Kaam utna hi hai, bas poore arrays se dheema.

### Optimal

Running sum mein se khud step ghatane par har step ke pehle ke weights milte hain. Steps ki har row aur weights ki har row ka size lo, aur in do columns ko divide karo. Mila hua program pehle divide karta tha aur baad mein quotients ko naapta tha, jo alag cheez hai.

## Code likho

Input padho, `move_report` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n · s) hai aur extra space O(n · s) hai.

Aam galti: Division ke neeche bada safety number jodna. Alarm thoda chup hota hai, par naapta ab bhi kuch aur hi hai.

**Sizes ka ratio lo, ratios ka size nahi.**
