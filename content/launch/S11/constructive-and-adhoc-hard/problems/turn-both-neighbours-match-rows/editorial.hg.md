## Samasya

**Face-up boards chunkar unke dono padosi palatte hue row s ko row t banao.**

```text
Input     Output
1         4 5 3 2 4
7
1011101
0111011
```

Picks 5 3 2 4, 1011101 ko saare ones aur phir 0111011 tak le jate hain.

## Samasya samjho

- Wahi board dobara chunne se pick wapas ho jata hai, kyunki wo board badla nahi tha.
- Sire wale boards kabhi nahi chune ja sakte.
- Jawab chhota hona zaroori nahi.

> **Note:** Zero sirf do jagah se hilta hai, to uski jagah ki parity wahi rehti hai.

## Hal tak pahuncho

### Example 1: ek chhoti row

11110 me zero jagah 5 par hai. 4 chuno: row 11011, zero ab jagah 3 par. 2 chuno: 01111, zero jagah 1 par.

**Kyun ye example?** Isse do jagah ki chhalaang dikhti hai.

### Brute force

s se saari rows dhoondo, 2^n tak.

### Optimal

1 par pick teen me se ek kaam karta hai. Ek zero ko do jagah hilata hai (110 se 011 ya ulta), do jagah door do zeros banata hai (111 se 010), ya unhe mitata hai. To har zero ko uski jagah se odd ya even likho aur saath wale barabar akshar kaato: ye word kabhi nahi badalta. Ye word kaafi bhi hai. Zeros baayein se padho, jab tak ones hain har ek ko baayein kudao. Wo rakhe zeros ke block ke bagal me aata hai, ya aakhri wale se do jagah baad; tab ek pick dono ko hata deta hai. Nateeja ek juda block hai, jo shuruaat aur length se tay hai. s aur t ke block milao, aur t ke picks ulte kram me wapas karo.

## Code likho

Input padho, `matchRows` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:turn-both-neighbours-match-row-run]]

Time complexity O(n^2) hai aur extra space O(n^2) hai.

Aam galti: sirf zeros ki ginti milana, ya doosra hissa ulta karna bhool jaana.

**Jab moves wapas ho sakti hain, to dono siron ko ek standard shakal tak lao.**
