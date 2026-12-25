## Samasya

**Aisi simit line kaise rakhte ho jismein log dono siron se aa aur ja sakte hain?**

```text
Input   Output
2 6     1 1
1 1 5   1 2
1 1 6   0 2
1 1 7   6 2
1 2 8   8 1
1 3     5 0
1 4
```

Do ki line 5 aur 6 se bhar jaati hai, isliye 7 mana hota hai. Urgent 8, 6 ko bahar karta hai. Serve 8 ko hataata hai, aur give up 5 ko.

## Samasya samjho

- `joinBack` fail ho sakta hai, `joinFront` kabhi nahi.
- Koi bahar tabhi hota hai jab line full ho.
- Har window object ki apni line hai.

> **Note:** khali deque ka `front()` ya `back()` padhna undefined behaviour hai.

## Hal tak pahuncho

### Example 1: full line mein urgent passenger

`cap` 3 aur line 1, 2, 3 lo. `joinFront(9)` full line dekhta hai, peeche ka token 3 bachata hai, use pop karta hai, aur 9 ko aage push karta hai. Line 9, 1, 2 hai aur call 3 lautati hai. Phir `serve` 9 aur `giveUp` 2 deta hai.

**Kyun ye example?** ek hi call mein dono sire badalte hain.

### Brute force

Vector lo aur `insert(begin())` ya `erase(begin())` lagao. Jawab sahi aate hain, par aage ka har operation saare elements sarkata hai.

### Optimal

`std::deque` isi ke liye hai: kisi bhi sire par jodna aur hatana constant time leta hai. Deque aur `cap` ko members rakho, taaki har object ka apna ho. Phir har method kuch hi lines ka hai: full ya khali check karo, chahiye wala sira padho, aur pop karo.

## Code likho

Ek `WindowQueue` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(q) hai.

Aam galti: khali deque se pop karna, objects ke beech ek `static` line baantna, ya pehle push karke galat sira hataana.

**Jab dono sire hilte hon, to deque lo.**
