## Samasya

**`map`, `filter` aur `reduce` khud kaise likhein ki ajeeb cases bhi match karein?**

```text
Input             Output
3                 [3040,_,3092] calls=2
map 3 4 _ 9       97 calls=2
reduce 10 2 1 2   28 calls=1
first 3 _ 5 7
```

Sample 1 mein `map` `fn` do baar call karta hai aur index 1 khaali chhodta hai. 10 wala `reduce` dono values ke liye `fn` call karta hai. Teesre argument ke bina wala `reduce` 5 leta hai, jo pehli bhari value hai, aur `fn` ek baar call karta hai.

## Samasya samjho

- `calls=` dikhata hai ki hole `fn` tak nahi pahunchna chahiye.
- `undef` teen arguments deta hai, isliye start value sach mein `undefined` hai.

> **Note:** `arr.length` holes bhi ginta hai, isliye har index par loop chalao aur har ek ko test karo.

## Hal tak pahuncho

### Example 1: gaps wali shot list

`[_, 6, _, 2]` lo aur jodne wala reduce, bina teesre argument. Index 0 hole hai, aage badho. Index 1 par 6 hai: wahi `acc` banta hai. Index 2 hole hai. Index 3 `fn(6, 2, 3, arr)` call karta hai, jo 8 deta hai. Ek call hui. Isi array par `map` do baar call karta aur 0 aur 2 par holes rakhta.

**Kyun ye example?** pehli bhari value index 0 par nahi hai, jahan code aksar tootta hai.

### Brute force

Pehle bhare indexes ek list mein jama karo, phir har kaam us list par karo. Sahi hai, bas har call mein ek extra array banta hai.

### Optimal

Har function 0 se `length - 1` tak ek loop hai jisme `i in arr` test hai. `myMap` `new Array(arr.length)` se shuru karta hai, isliye na chhui jagah holes rehti hain. `myFilter` rakhi values push karta hai. `myReduce` `arguments.length` dekhta hai: 3 se kam ho to pehla bhara index dhoondta hai, na mile to throw karta hai, aur uske baad se aage chalta hai.

## Code likho

Input padho, `myReduce` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total length) hai aur extra space O(L) hai.

Aam galti: `if (init === undefined)` likhna. Caller jaan boojh kar `undefined` de sakta hai.

**Holes chhoot jaate hain, aur "diya nahi gaya" arguments ki ginti se pata chalta hai.**
