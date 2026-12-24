## Samasya

**Dabbon ke wo sets gino jinke daam ka jod theek `k` hai.**

```text
Input     Output
4 5       4
2 0 3 5
```

Daam 2, 0, 3 aur 5 hain aur `k = 5`. Dabbe 2 aur 3 se 5 banta hai, aur akele 5 wale dabbe se bhi. Free dabba kisi bhi set me aa sakta hai ya bahar reh sakta hai, to 4 tareeke hain.

## Samasya samjho

- Dabbe alag alag cheezein hain, chahe daam barabar ho.
- Free dabba choices dugni karta hai: liya ya nahi liya.
- Ginti bahut badi ho sakti hai, isliye modulo 1000000007 print karo.

> **Note:** Ye ginti ka sawal hai, isliye table me haan ya na nahi, numbers rakhe jate hain.

## Hal tak pahuncho

### Example 1: do barabar dabbe aur ek free dabba

Daam 3, 0 aur 3 lo, `k = 3`. Shuru me 0 ka ek tareeka hai. Pehle 3 ke baad totals 0 aur 3 ka ek ek tareeka hai. Free dabba dono ko do do kar deta hai. Doosre 3 ke baad total 3 ko uske purane 2 aur total 0 ke 2 tareeke milte hain, yaani 4.

**Kyun ye example?** Isme dono jaal ek saath dikhte hain, barabar daam aur zero daam.

### Brute force

Dabbon ka har set check karo. 100 dabbon par 2^100 sets hote hain.

### Optimal

`ways[s]` ko ab tak dekhe gaye dabbon se total `s` wale sets ki ginti maano. `x` daam ka naya dabba saare purane sets rakhta hai aur total `s - x` wale har set ko aage bhi badhata hai. Isliye `ways[s]` me `ways[s - x]` jodo. `s` ko `k` se `x` tak neeche chalao, taaki purani value padhi jaye. `x = 0` par `ways[s]` khud me judta hai, jo bilkul sahi hai. Har jod ke baad modulo lo.

## Code likho

Input padho, `countBills` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:festival-sweet-boxes-exact-bil-run]]

Time complexity O(n · k) hai aur extra space O(k) hai.

Aam galti: free dabbe chhod dena ya loop ko 1 par rok dena.

**Ginti me purane tareeke jodo; zero ko bhi kisi aam daam ki tarah chalne do.**
