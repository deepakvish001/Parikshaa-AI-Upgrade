## Samasya

**Lines ki ginti na di ho to har line, khaali bhi, kaise padhein?**

```text
Input      Output
20 30 15   3 65
           0 0
50 -10     2 40
           3 105
```

Khaali doosri line se khaali list banti hai, isliye `0 0` print hota hai, aur teeno dinon ka total 105 hai.

## Samasya samjho

- Register khatam hone ka ek hi nishaan hai: input ka ant.
- Khaali line bhi asli din hai aur list mein rehni chahiye.

> **Note:** khaali line par `split()` aur `split(" ")` alag kaam karte hain.

## Hal tak pahuncho

### Example 1: chhutti wala hafta

Lines lo: `5 5`, phir khaali, phir `12`. Pehli se `[5, 5]`, doosri se `[]`, teesri se `[12]` banta hai, aur phir input khatam, to loop ruk jaata hai. Program `2 10`, `0 0`, `1 12` aur ant mein `3 22` print karta hai.

**Kyun ye example?** beech ki chhutti dikhati hai ki khaali line ant nahi hai.

### Brute force

Endless loop mein `input()` call karo aur rukne ke liye `EOFError` pakdo. Sahi hai, bas lamba: `try` aur `break` yaad rakhna padta hai.

### Optimal

File par `for` loop chala sakte hain, aur `sys.stdin` ek file hai. Wo ek baar mein ek line deta hai, newline ke saath, aur ant par ruk jaata hai. Bina argument wala `split()` newline aur spaces hata deta hai, aur khaali line par khaali list deta hai. `map(int, ...)` words ko numbers banata hai.

## Code likho

Input padho, `read_days` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total) hai aur extra space O(total) hai.

Aam galti: pehli khaali line par ruk jaana, jaise khaali line ka matlab input ka ant ho.

**Input khatam hone tak padho, khaali dikhne wali line tak nahi.**
