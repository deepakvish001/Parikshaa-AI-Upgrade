## Samasya

**Flavour 1 se shuru hone wali saari dabbon ki lines gino, modulo `1000000007`.**

```text
Input     Output
4         180
3 1 2 1
```

Flavour 1 ka ek dabba pehli jagah leta hai. Bache counts 2, 1, 2, 1 hain, to 180 lines banti hain.

## Samasya samjho

- Ek flavour ke dabbon me farak nahi pata chalta.
- Saare dabbe lagane hain, aur pehla flavour 1 ka hai.
- `C(t, c)` yaani `t` jagahon me se `c` jagah chunne ke tareeke.

> **Note:** Flavour 1 ka koi dabba na ho to jawab 0 hai.

## Hal tak pahuncho

### Example 1: do flavour, do do dabbe

A ke 2 aur B ke 2 dabbe lo, A pehle. Ek A fix hai. Bacha 1 A aur 2 B. A 3 me se koi bhi jagah le sakta hai aur B baaki bharta hai, to 3 lines: AABB, ABAB, ABBA.

**Kyun ye example?** Jawab itna chhota hai ki list kar sako, aur dikhta hai ki do B dabbe adla badli karne se nayi line nahi banti.

### Brute force

Dabbon ka har kram banao aur alag wale rakho. 2000 dabbon ke kram bahut hi zyada hain.

### Optimal

Aage ke liye flavour 1 ka ek dabba hata lo. Phir flavours ek ek karke jodo. Line `t` jagahon ki ho aur `c` naye dabbe hon, to unki jagahein `C(t, c)` tareekon se chuno. Purane dabbe baaki jagahon me apne purane kram me aate hain. In numbers ko multiply karo. Pascal triangle har `C(t, c)` sirf jod se deta hai, to remainders ko bhaag dene ki zaroorat nahi.

## Code likho

Input padho, `countShelves` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-sweet-boxes-on-shelf-run]]

Time complexity O(B^2), B is the total number of boxes hai aur extra space O(B^2) hai.

Aam galti: ek remainder ko doosre se bhaag dena, ya pehla dabba fix karna bhool jaana.

**Ek jaisi cheezon ki jagah chuno, unhe aapas me kram mat do.**
