## Samasya

**Logon ko us kram me likho jis kram me file unke paas pahunchti hai.**

```text
Input            Output
5                10 20 40 50 30
10 20 30 40 50
```

10 sabse upar hai, to wo pehle padhta hai. 20 ki team (20, 40, 50) poori hoti hai tab 30 ko file milti hai.

## Samasya samjho

- Har number ek insaan hai, aur `-1` batata hai ki wahan junior nahi hai.
- Pehla number office ka head hai.
- Left team hamesha right team se pehle padhti hai.

> **Note:** Har team khud ek chhota office hai jiska apna head aur do chhoti teams hain, isliye ek hi niyam har level par chalta hai.

## Hal tak pahuncho

### Example 1: ek head jiski ek team gehri hai

`3 8 6 -1 2` lo. 3 padhta hai. Phir left team shuru: 8 padhta hai, aur 8 ka left junior nahi hai to right junior 2 padhta hai. Ab left team khatam, to 6 padhta hai. Kram hai 3 8 2 6.

**Kyun ye example?** Isme ek junior gayab hai, aur dikhta hai ki left ka gehra insaan right ke upar wale insaan se pehle aata hai.

### Brute force

Apna stack rakh kar har insaan ko pehli baar pahunchne par likh sakte ho. Ye bhi O(n) hai, par stack khud sambhalna padta hai.

### Optimal

Har team ka niyam ek hi hai: head, left team, right team. Ise preorder kehte hain. Ek node ke liye function likho. Node na ho to return karo. Warna uski value jodo, phir left child par aur uske baad right child par function call karo. Har node ek hi baar aata hai.

## Code likho

Input padho, `readOrder` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:office-file-reading-order-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: input ki tarah level by level padhna. Left ka gehra junior head ke right junior se pehle aana chahiye.

**Preorder yaani node apne dono subtrees se pehle aata hai.**
