## Samasya

**Batao gate se k-wa nikalne wala kis line ka kaunsa passenger hai.**

```text
Input       Output
5 3 2 1 4   B 1
3 6 7 8     B 2
            A 5
            B 3
```

Order A1, A2, B1, A3, A4, B2, A5, B3 hai, to jagah 3, 6, 7 aur 8 par B1, B2, A5 aur B3 hain.

## Samasya samjho

- Baari me line A se `a`, phir line B se `b` jaate hain.
- Chhoti baari me sirf bache hue passengers jaate hain.
- Ek line khatam hone ke baad doosri khali hone tak chalti hai.

> **Note:** Lines me 10^12 log tak ho sakte hain, isliye kisi ko ek-ek karke nahi gin sakte.

## Hal tak pahuncho

### Example 1: 2 aur 3 ki baari

Lambi lines ke saath `a = 2`, `b = 3` lo. Har round me 5 jagah hain. Jagah 12 se pehle 2 poore rounds hain, yaani A ke 4 aur B ke 6, phir A ke 2 aur, to jagah 12 par A6 hai.

**Kyun ye example?** Poore rounds aur remainder se bina loop ke jawab mil jaata hai.

### Brute force

Baari-baari se poora order banao. Das kharab logon ki lines par ye kabhi khatam nahi hota.

### Optimal

Maano `f(m)` pehle `m` me line A ke passengers hain. Endless lines me `f(m) = (m / (a + b)) · a + min(m mod (a + b), a)`. Line A `p` se zyada nahi de sakti, aur line B `q` se zyada nahi, to `f(m)` kam se kam `m - q` aur zyada se zyada `p` hai. Is range me clip karo. `k`-wa passenger A se tabhi hai jab `f(k) > f(k - 1)`, aur tab number `f(k)` hai. Warna wo B se hai, number `k - f(k)`.

## Code likho

Input padho, `whoIsKth` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:boarding-two-lines-who-is-kth-run]]

Time complexity O(1) a question hai aur extra space O(1) hai.

Aam galti: line A ka khatam hona sambhalna aur line B ko bhool jaana.

**Pehle k me ek tarah ke kitne hain wo gino, phir k ko k - 1 se compare karo.**
