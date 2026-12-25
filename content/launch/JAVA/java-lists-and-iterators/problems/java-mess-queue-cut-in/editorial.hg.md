## Samasya

**Aisi line kaise rakho jismein student kisi batayi jagah par bhi ghus sake?**

```text
Input      Output
5          neha
J amit     amit ravi om
J ravi
C 1 neha
S
C 3 om
```

`amit` aur `ravi` line mein aate hain, `neha` dono ke aage ghusti hai aur serve ho jaati hai. `om` place 3 maangta hai, jo aakhri student ke ek aage hai, isliye wo sabse peeche khada hota hai.

## Samasya samjho

- Statement mein places `1` se shuru hote hain, list ke index `0` se.
- Ant se aage ki place ka matlab line ka ant hai.
- Khali line par `serve` `-` return karta hai aur kuch nahi badalta.

> **Note:** `ArrayList` baad wale naam khud khiskati hai, tumhe shift nahi karna.

## Hal tak pahuncho

### Example 1: aakhri student se pehle ghusna

Line `a b` hai. `C 2 z` ka matlab `z` number 2 par ho. Index `2 - 1 = 1` hai, to `line.add(1, "z")` se `a z b` banta hai: `b` ek kadam peeche gaya. Ab `C 7 y` index 6 maangta hai, par size 3 hai, to 3 use karo aur `a z b y` milta hai.

**Kyun ye example?** ismein line ke andar ki place aur bahar ki place dono dikhti hain, aur dono alag chalti hain.

### Brute force

Place se pehle wala hissa, naya naam aur baad wala hissa jodkar nayi list banao. Ye sahi hai aur 2000 operations tak kaafi tez bhi, par har baar poori line copy hoti hai.

### Optimal

`ArrayList` mein `add(index, item)` pehle se hai. Place mein se ek ghatao to index milta hai, aur agar wo `size()` se bada ho to `size()` lo, kyunki usse bade index par `add` exception deta hai. `serve` ke liye pehle `isEmpty()` dekho, phir `remove(0)` front naam return karta hai aur baaki aage khisak jaate hain.

## Code likho

Ek `MessQueue` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * q) hai aur extra space O(q) hai.

Aam galti: check ke bina `place - 1` de dena, jisse badi place par program crash ho jaata hai.

**`add(index, item)` beech mein daalta hai, aur index zyada se zyada size ho sakta hai.**
