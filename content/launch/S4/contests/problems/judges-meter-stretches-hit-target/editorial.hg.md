## Samasya

**Wo stretches gino jinka 0 se shuru meter theek T ho.**

```text
Input     Output
4 2       3
3 5 2 4
```

Akela judge apna hi number deta hai, to 2 wala ginta hai. Do judges doosra minus pehla dete hain: 5 - 3 aur 4 - 2 dono 2 hain. Kul 3 stretches.

## Samasya samjho

- Numbers x, y, z ka meter z - y + x hai: signs baari baari badalte hain, aakhri number par plus.
- Stretch uske pehle aur aakhri judge se tay hota hai.
- Lagbhag n²/2 stretches hain, ek ek karke bahut zyada, aur ginti 32 bits paar kar sakti hai.

> **Note:** Poori line par chala ek hi meter har stretch ki jaankari rakhta hai.

## Hal tak pahuncho

### Example 1: ek odd aur ek even length

Numbers 4, 1, 6 aur T = 3. Poori line ka meter q = 4, -3, 9 hai, aur kisi se pehle q = 0. Judges 2..3 ka stretch even length hai: q[3] - q[1] = 9 - 4 = 5. Judges 1..3 odd length hai: q[3] + q[0] = 9. Akela judge 2 q[2] + q[1] = 1 deta hai.

**Kyun ye example?** Teen numbers par dono formula dikh jaate hain.

### Brute force

Har judge se shuru karke meter daayein chalao. 100000 judges par karib 5 billion steps.

### Optimal

q[i] judges 1 se i ka meter hai, to q[i] = a[i] - q[i-1]. Stretch l..r ke judges ke signs q[r] jaise hi hain. Pehle wale judges ka bacha hissa q[l-1] hai, jo length ke hisaab se ghatta ya judta hai: even length par q[r] - q[l-1], odd par q[r] + q[l-1]. r ko baayein se daayein chalao aur pehle ke q values ke do maps rakho, jagah ki parity se alag. r jaisi parity wale map me q[r] - T gino, doosre me T - q[r]. Shuru me even map me q = 0 rakho.

## Code likho

Input padho, `countStretches` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:judges-meter-stretches-hit-tar-run]]

Time complexity O(n) expected hai aur extra space O(n) hai.

Aam galti: dono signs ke liye ek hi map lagana, jisse odd aur even length ke stretches mil jaate hain.

**Jab signs baari baari badlein, to prefix values ko parity se alag rakho.**
