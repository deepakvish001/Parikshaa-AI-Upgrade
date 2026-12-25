## Samasya

**Books `w` helpers mein kaise baantein, har round ka ant kaise jaanein, aur din saaf tareeke se kaise band karein?**

```text
Input      Output
2 2        shelved 2 shelves 12 torn 1
3 5 -2 7   shelved 3 shelves 16 torn 1
1 4        puts 6 marks 6 stops 2
           busy 2 left 0
```

Pehle round mein do achhi aur ek phati book hai, isliye report 2 shelved aur 1 torn dikhati hai. Kul chhe items queue se guzarte hain.

## Samasya samjho

- `join` marks dekhta hai, queue ka size nahi.
- Phati book bhi poori ho chuki hai.
- Har helper ko theek ek stop value milni chahiye.

> **Note:** kis helper ko kaunsi book milegi ye tay nahi, isliye print hui koi cheez us par nirbhar nahi.

## Hal tak pahuncho

### Example 1: do helpers aur ek phati book

3, -5 aur 6 daalo. Helper ek 3 leta hai aur helper do -5; dono kaam par hain. Queue mein abhi 6 hai. `shelve(-5)` raise karta hai, par `finally` use done mark karta hai. Baaki books bhi ho jaati hain. Teesre mark ke baad `join` jagta hai aur report 2 shelved, 1 torn dikhati hai. Phir do `None` dono helpers ko ghar bhejte hain.

**Kyun ye example?** isse dikhta hai ki kaam khatam hone se bahut pehle queue khaali ho sakti hai.

### Brute force

Ek loop jo book ke baad book rakhe wahi counts dega, par ek waqt par ek hi book hogi aur queue hi nahi. Kul kaam utna hi lagta hai.

### Optimal

`w` tasks shuru karo. Har ek loop kare: item lo, `try` ke andar kaam karo, `finally` mein `task_done` bulao, aur `None` par return karo. Caller ek round daalta hai, `q.join()` await karta hai aur report karta hai. Queue ke andar ka counter har put par badhta hai aur har `task_done` par ghatta hai; `join` zero ka wait karta hai. Ant mein `w` stop values daalo aur tasks ko gather karo.

## Code likho

Input padho, `run_day` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total books + w) hai aur extra space O(total books + w) hai.

Aam galti: `get` ke turant baad `task_done` bulana, jisse `join` tab return karta hai jab books abhi haath mein hain; ya kai helpers ke liye ek hi stop value bhejna.

**Kaam ke baad mark karo, report se pehle join, aur har worker ke liye ek stop value.**
