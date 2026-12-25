## Samasya

**Kamzor lines tootne par ek pole se neeche pahunchne wale ghar gino.**

```text
Input       Output
5 3         11
1 1 2 2     6
5 2 8 4     15
1 2 3 4 5
2 4
2 6
1 1
```

Pole 2 ke neeche poles 4 aur 5 hain, lines 8 aur 4. w = 4 par dono bachti hain: 11. w = 6 par sirf pole 4: 6.

## Samasya samjho

- Current parent ki taraf upar nahi jaata.
- `w` strength wali line chalti hai.
- Har sawaal ka apna w hai.

> **Note:** Mazboot se kamzor ki taraf jaane par lines sirf judti hain. Saare sawaal pata hain, to unhe is kram me le sakte ho.

## Hal tak pahuncho

### Example 1: ulte kram me judne wala path

Path 1-2-3 lo, har pole par ek ghar, line 2-3 strength 9 aur line 1-2 strength 5. w = 9 par pole 3, pole 2 ko 1 deta hai, to pole 2 ki reach 2. w = 5 par pole 2, pole 1 se judta hai aur 2 deta hai, to pole 1 ki reach 3. Agar line 1-2 zyada mazboot hoti, to baad me 2-3 judne par poles 2 aur 1 dono me jodna padta.

**Kyun ye example?** Isse dikhta hai ki ek join sirf parent nahi, kai ancestors badal sakta hai.

### Brute force

Har sawaal par v ke neeche khojo: 900 million steps tak.

### Optimal

reach(v) wo ghar hain jinhe v bijli de sakta hai. c ke upar wali line judne par reach(c), p aur p se jude har ancestor me judta hai, p ke group ke top t tak. DSU top rakhta hai. Path add ke liye p par +x aur t ke parent par -x rakho; tab kisi pole ka fayda uske subtree ka jod hai. Euler tour subtree ko range banata hai aur Fenwick tree jodta hai. reach(v) = h_v + wo jod.

## Code likho

Input padho, `poweredHouses` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:houses-still-powered-below-pol-run]]

Time complexity O((n + q) log n) hai aur extra space O(n + q) hai.

Aam galti: DSU se group size poochhna. Group me v ke upar wale poles bhi hote hain.

**Point read wala path add do point updates aur ek subtree sum ban jaata hai.**
