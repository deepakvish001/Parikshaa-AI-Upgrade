## Samasya

**Prices badlein aur dishes hat kar lautein, tab board ko likhne ke order mein kaise rakho?**

```text
Input         Output
4             idli:35 dosa:50
put idli 30   end
put dosa 50
put idli 35
show
```

`idli` pehle likhi gayi thi; naya price use hilata nahi.

## Samasya samjho

- Price badalne par line wahi rehti hai.
- `remove` ke baad dobara put hui dish nayi hai.

> **Note:** digit wale codes plain object ka jaal hain.

## Hal tak pahuncho

### Example 1: codes 100 aur 3

`100` aur phir `3` put karo. `Map` unhe likhne ke order mein dikhata hai. Plain object `3` pehle dikhata hai, kyunki array index jaisi keys pehle, number order mein aati hain.

**Kyun ye example?** dono order sirf digit codes par alag hote hain, isliye words wale tests bug chhupa dete hain.

### Brute force

Pairs ka array rakho, price badalne ke liye dhoondho, hatane ke liye `splice`. Ye sahi hai aur 100 dishes ke liye theek, par har baat khud sahi likhni padti hai.

### Optimal

`Map` insertion order yaad rakhta hai. Maujood key par `set` sirf value badalta hai. `delete` key ko poora hata deta hai, isliye baad ka `set` use ant mein jodta hai. Yahi board ka rule hai, to har method ek line ka hai. Pehli key `keys().next().value` se aati hai, aur map ko spread karne se pairs upar se neeche milte hain.

## Code likho

Input padho, `makeBoard` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q + s * d) hai aur extra space O(d) hai.

Aam galti: har `set` se pehle delete karna, jisse update hui dish neeche chali jaati hai.

**Update jagah rakhta hai, delete jagah bhool jaata hai.**
