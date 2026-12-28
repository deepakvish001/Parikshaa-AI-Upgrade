## Samasya

**Har naye message ke liye batao ki `r` ke andar kitne purane messages hain aur unki importance ka mean kya hai.**

```text
Input      Output
1          3 60.000000
4 3 2 5    0 -1.000000
10 10 80   1 10.000000
13 14 40
30 30 10
10 14 60
10 10
30 36
33 34
```

Pehle naye message ke 5 ke andar teen purane hain, doosre ka koi nahi, aur teesre ka ek hai jo theek border par hai.

## Samasya samjho

- Border andar hi gina jaata hai.
- Ginti 0 ho to mean `-1` hai, jo koi asli mean nahi ho sakta.
- Andar ki har row barabar ginti hai, chahe kitni bhi paas ho.

> **Note:** Tay `k` ke saath ajeeb message ko bhi `k` padosi mil jaate hain, sab door ke, aur jawab pakka lagta hai. Radius se program keh sakta hai ki use nahi pata.

## Hal tak pahuncho

### Example 1: ek line par chaar messages

Purani ginti 2, 5, 6, 20 ki importance 10, 40, 70, 90 hai aur `r = 3`. 5 wale naye message ki distances 3, 0, 1, 15 hain: teen andar, mean 40. 12 wale ki 10, 7, 6, 8 hain: koi nahi, isliye 0 aur -1.

**Kyun ye example?** Isme border wali ek row bhi dikhti hai aur aisi query bhi jiska koi jawab nahi deta.

### Brute force

80 million pairs par do loops, har ek mein 8 tak ginti, saade Python mein kai minute lenge.

### Optimal

Squares compare karo: wo poore numbers hain, isliye border exact hai. 256 naye messages ke liye ek matrix product purane messages tak ki saari squared distances deta hai. 0 aur 1 ki table ko rows par jodo to ginti, aur `y` se multiply karo to sums. Phir block phenk do, isliye `m` kuch bhi ho, memory chhoti rehti hai.

## Code likho

Input padho, `ask_within` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n m d) hai aur extra space O(n B) for blocks of B new messages hai.

Aam galti: Saare pairs ki ek table banana. 8 bytes ke 80 million numbers 640 MB hain, aur har ginti ka subtraction uska 8 guna maangta hai.

**Agla block banane se pehle is block ko un thode numbers mein badal do jo chahiye.**
