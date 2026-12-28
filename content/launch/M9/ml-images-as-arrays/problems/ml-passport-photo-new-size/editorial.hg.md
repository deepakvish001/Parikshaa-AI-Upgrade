## Samasya

**Photo ko doosri ginti ki rows aur columns ke saath dobara banao, dhakne wale pixel ko copy karke ya chaar paas ke pixels ko milakar.**

```text
Input             Output
2                 20.000000 32.500000 57.500000 70.000000
2 2 1 1 4 blend   7.000000 4.000000
10 50
30 90
1 3 1 1 2 near
7 9 4
```

Do purani rows ke beech ki ek nayi row averages 20 aur 70 deti hai, aur chaar naye columns 20 se 70 tak jaate hain, dono sire ruke rehte hain.

## Samasya samjho

- Height aur width ka apna apna scale hai: `H / H2` aur `W / W2`.
- Ek colour sirf usi colour ke saath milta hai.
- "blend" mein bahari centres ke bahar wala naya pixel border ki value leta hai.

> **Note:** Copy karne se edges sakht rehte hain aur photo badi hone par blocks dikhte hain. Blend smooth dikhta hai par edges thode naram kar deta hai.

## Hal tak pahuncho

### Example 1: chaar pixels se teen

Row 0, 40, 80, 100 ko teen pixels banana hai. Points 0.667, 2 aur 3.333 hain. Copy pixels 0, 2 aur 3 leta hai: 0, 80, 100. Blend ke liye 0.5 ghatao: 0.167, 1.5 aur 2.833. Isse 6.667, 60 aur 96.667 milte hain.

**Kyun ye example?** Beech ka point theek do pixels ki seema par hai, jahan dono tareeke sabse alag hain.

### Brute force

Loop mein har naye pixel par jao aur uski jagah aur chaar weights dobara nikalo. Jawab sahi hai, par Python mein har pixel dheeme loop ka daam deta hai.

### Optimal

Row ki jagah column par nirbhar nahi hai. Isliye row numbers aur unke weights ka ek array nikalo, aur column numbers aur unke weights ka ek. In arrays se uthane par poori photos milti hain. Pehle columns milao, phir rows, aur weights ko apne shape se colours par phailne do.

## Code likho

Input padho, `new_size` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(H2 · W2 · C) hai aur extra space O(H2 · W2 · C) hai.

Aam galti: `i * H / H2` lagana. Ye kone milata hai, centres nahi, aur photo pixel ke ek hisse jitni khisak jaati hai.

**Pehle centres sahi jagah rakho; baaki sirf uthana aur milana hai.**
