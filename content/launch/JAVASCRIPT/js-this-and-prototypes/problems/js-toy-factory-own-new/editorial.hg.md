## Samasya

**Maker function ke liye `new` jo kuch karta hai, wo haath se kaise karein?**

```text
Input             Output
3                 object maker top 50 hand 1 #top
toy top 2 30 20   object maker car 75 hand 2 #car
toy car 1 75      object maker top 0 hand 3 #top
toy top 0
```

Toy maker sirf `this` par fields likhta hai aur kuch return nahi karta. Isliye har result naya object hai, uska prototype maker ka prototype hai, aur label method wahin milta hai.

## Samasya samjho

- Result ka prototype utna hi zaroori hai jitne uske fields.
- Lautayi value tabhi jeetti hai jab wo object ya function ho.
- `hand` batata hai ki asli `new` use nahi hua.

> **Note:** `typeof null` `"object"` hota hai, isliye `null` ka check alag chahiye.

## Hal tak pahuncho

### Example 1: number return karne wala maker

`num ring 2 4 5` lo. Hum `num.prototype` se object banate hain aur maker us par chalate hain: wo tag `ring` aur total 9 likhta hai, phir 9 return karta hai. Number object nahi hai, to use phenk kar object dete hain.

**Kyun ye example?** yahi wo case hai jahan har truthy return value rakhna galat ho jaata hai.

### Brute force

`{}` banao, `F.apply` se maker call karo, aur object do. Prototype kho jaata hai, to label nahi milta, aur purana toy dene wala shelf bhi ignore ho jaata hai.

### Optimal

`F.prototype` object ho to wahi lo, warna `Object.prototype`, aur use `Object.create` ko do. Naye object par `F` ko saare arguments ke saath apply karo. Phir lautayi value jaancho: function, ya non-null object, hai to wahi jawab; baaki sab ignore.

## Code likho

Input padho, `construct` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total parts) hai aur extra space O(q) hai.

Aam galti: `return result || obj` likhna, jisse number ya string object ki jagah le leta hai.

**`new` matlab banao, jodo, chalao, aur phir chuno.**
