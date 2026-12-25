## Samasya

**Har kandil ka ek side chuno taaki AND sabse bada ho, kam se kam ghumao ke saath.**

```text
Input     Output
3         12 1
13 3 12
2 14 4
```

Fronts 13, 3, 12 aur backs 2, 14, 4 hain. Sirf beech wala kandil ghumane par 13, 14 aur 12 dikhte hain, aur unka AND 12 hai. 13 ya zyada kisi se nahi banta.

## Samasya samjho

- Har kandil apne do codes me se theek ek deta hai.
- AND me bit tabhi rehta hai jab har dikhne wale code me ho.
- Doosra number un kandilon ki ginti hai jo peeche ka side dikhate hain.

> **Note:** Bit `2^k` neeche ke saare bits ke jod se bada hai, isliye upar ka bit neeche walon ke liye kabhi nahi chhodte.

## Hal tak pahuncho

### Example 1: do kandil, ek jaal

Fronts 2, 1 aur backs 1, 2 lo. Bit 1 possible hai: 2 aur 2 dikhao. Bit 0 akela bhi possible hai, 1 aur 1 se. Par dono bits saath chahiye to kisi side ki value 3 honi chahiye, jo hai nahi. To glow 2 hai, ek ghumao ke saath.

**Kyun ye example?** Har kandil me dono bits kahin hain, par ek hi side par nahi.

### Brute force

Side ke saare chunav try karo. 50000 kandilon ke 2^50000 chunav hain, jo namumkin hai.

### Optimal

`glow` me jeete hue bits rakho. Bit 29 se 0 tak `want = glow | (1 << bit)` lo. Ye tab possible hai jab har kandil me `f & want == want` ya `b & want == want` ho, aur kandil ek dusre ko nahi chhedte. Aisa ho to `glow = want`. Aakhir me kandil tabhi ghumana hai jab uske front me `glow` nahi.

## Code likho

Input padho, `bestGlow` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-faced-festival-kandil-comm-run]]

Time complexity O(30 n) hai aur extra space O(1) hai.

Aam galti: har bit ko akele jaanchna, jisse ek kandil ke alag sides se do bits le liye jaate hain.

**Sabse bada AND ya OR ho to upar ke bit se jawab pakka karo aur har prefix jaancho.**
