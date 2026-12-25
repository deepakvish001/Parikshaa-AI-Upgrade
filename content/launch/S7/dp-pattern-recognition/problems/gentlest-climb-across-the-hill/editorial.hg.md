## Samasya

**Upar-baayein square se neeche-daayein square tak sabse sasta raasta nikaalo.**

```text
Input   Output
2 3     5
1 5 2
3 4 6
```

Down, right, right wala raasta heights 1, 3, 4, 6 se guzarta hai. Uski chadhai ka jod 5 hai, aur baaki do raaste mehnge hain.

## Samasya samjho

- Sirf do chaal hain: right aur down.
- Step ka cost `max(0, new − old)` hai.
- Shuru wale square ka koi cost nahi.

> **Note:** Utrai se mehnat wapas nahi milti. Wo bas free hai.

## Hal tak pahuncho

### Example 1: ek chhoti dhalaan jisme jaal hai

Rows 0 0 9 aur 5 0 0 lo. Right, phir down, phir right jaane par heights 0, 0, 0, 0 milti hain aur kuch nahi lagta. Do baar right jaane par 9 chadhna padta hai.

**Kyun ye example?** Pehle do step barabar lagte hain, par baad me sirf ek raasta sasta rehta hai. Step by step choice ye nahi dekh sakti.

### Brute force

Har raasta try karo. 300 by 300 grid me itne raaste hain ki koi computer nahi chal sakta.

### Optimal

Kisi square me sirf upar se ya baayein se aa sakte ho. To uski sabse kam mehnat un dono me chhoti hai, har ek me aakhri step ki chadhai jodkar. Row by row bharo. Memory ke liye numbers ki ek row kaafi hai.

## Code likho

Input padho, `leastClimb` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:gentlest-climb-across-the-hill-run]]

Time complexity O(r · c) hai aur extra space O(c) hai.

Aam galti: heights ka absolute difference lena, jo neeche utarne ka bhi paisa leta hai.

**Right aur down wale grid me har square ko sirf apne do pehle wale padosi chahiye.**
