## Samasya

**Drum ko din-ba-din follow karo aur gira aur bacha paani batao.**

```text
Input     Output
4 10 3    4 1
8 9 0 0
```

Din 1 ke baad 5 litre hain. Din 2 par 9 aata hai, yaani 14, to 4 girte hain aur paani dene ke baad 7 bachte hain. Do sookhe din 6 nikaalte hain, to 1 bachta hai.

## Samasya samjho

- Drum shuru me khaali hai.
- Har din barish paani dene se pehle aati hai.
- Drum me kabhi `cap` se zyada ya 0 se kam litre nahi hote.

> **Note:** Dono steps ka kram jawab badal deta hai.

## Hal tak pahuncho

### Example 1: ek chhota drum

cap 6, use 2 aur barish 9, 1 lo. Din 1: 9 litre me se 3 girte hain, 6 rehte hain, aur paani dene ke baad 4 bachte hain. Din 2: 4 + 1 = 5, kuch nahi girta, aur 3 bachte hain. Jawab 3 3.

**Kyun ye example?** Isme ek din paani girta hai aur ek din nahi.

### Brute force

Paani ek-ek litre chalao. 1000 dino me 1000 litre tak ho to karib bees lakh chhote steps, jo bekaar kaam hai.

### Optimal

`water` aur `spilled` rakho. Har din barish jodo. water cap se upar ho to extra spilled me jodo aur water ko cap karo. Phir use ghatao, par kam se kam 0 rakho.

## Code likho

Input padho, `rainBarrel` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:rain-barrel-overflow-and-water-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: spill check karne se pehle `use` ghatana, jisse gira hua paani bhi bach jaata hai.

**Simulation me state chhoti rakho aur story ka kram theek-theek follow karo.**
