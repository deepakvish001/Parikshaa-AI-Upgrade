## Samasya

**Zyada se zyada `⌊(n + d) / 2⌋` dibbe chuno jinme har kism ke kam se kam aadhe moti hon.**

```text
Input   Output
5 2     3
5 1     2 3 5
4 5
0 1
1 5
3 0
```

Zyada se zyada 3 dibbe aate hain. Dibbe 2, 3 aur 5 me 13 me se 4 + 0 + 3 = 7 aur 12 me se 5 + 1 + 0 = 6 moti hain, dono kam se kam aadhe.

## Samasya samjho

- Sirf poore dibbe liye jaate hain.
- Aadha saari `d` kismon ke liye ek saath chahiye.
- Limit ke andar har chunaav chalta hai.

> **Note:** Chune hue sum ke double ko total se compare karo, tab odd total me dikkat nahi hoti.

## Hal tak pahuncho

### Example 1: ek kism, do kate dibbe

Ek kism, dibbe 3 aur 9, dono ka aadha: 1.5 + 4.5 = 6. Doosre ko 1 hissa ghatao to pehle ko 3 hisse badhao: 3 · 3 = 9 · 1, to total wahi rehta hai. Pehla 1 par pahunchta hai jab doosra 1/3 par hai: 3 + 3 = 6. Ab ek dibba poora hai aur sirf ek kata hai.

**Kyun ye example?** Ek dependence do kate dibbon ko ek bana deti hai, aur total kabhi nahi hilta.

### Brute force

10000 dibbon ke saare groups 2^10000 hain. Jab kismein alag dibbon me hon to greedy chunaav fail hota hai.

### Optimal

Maano `x_i` dibbe `i` ka liya hua hissa hai, shuru me har ek 1/2. Koi bhi `d + 1` kate dibbe `d` dimensions ke vectors hain, to unka koi combination zero hai. Us par chalo jab tak koi hissa 0 ya 1 na ho. Aakhir me `f ≤ d` dibbe kate hain. Poore aur kate dibbon me kam se kam aadha hai. Hisse `1 - x_i` bhi theek aadha dete hain, to khaali aur kate dibbon me bhi. Chhote group me zyada se zyada `(n - f) / 2 + f ≤ (n + d) / 2` dibbe hain. Chhoti equations sabse bade pivot se solve karo; sums whole numbers hain, to chhoti errors se fark nahi padta.

## Code likho

Input padho, `pickBoxes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:half-of-every-bead-kind-few-bo-run]]

Time complexity O(n · d^3) hai aur extra space O(n · d) hai.

Aam galti: hamesha poore dibbe lena. Wo khaali dibbon se zyada ho sakte hain.

**Fractional solution ko corner tak dhakelo, aur bahut kam fractions bachte hain.**
