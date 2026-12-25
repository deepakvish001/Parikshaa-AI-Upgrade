## Samasya

**Ek outcome ko counters ki list se kaise bhejein, jinmein kuch theek parcel ke liye hain aur kuch trouble ke liye?**

```text
Input        Output
1            ok 107 : 1 2 4
ok 5 4
W add 3
W fail 7
W add 1
R give 100
```

Counter 2 ka throw chain ko rejected bana deta hai. Counter 3 work counter hai, isliye wo chhoot jaata hai, aur counter 4 code pakad kar normal number return karta hai.

## Samasya samjho

- Har parcel ke `k` counters padhe jaate hain, aur sirf function call karne wale list hote hain.
- Aakhri shabd `ok` ya `bad` last promise ki state hai.

> **Note:** code `0` bhi asli trouble code hai.

## Hal tak pahuncho

### Example 1: beech mein rescue

Parcel 2 ke saath theek shuru hota hai. Work counter `fail 9` throw karta hai, to chain 9 ke saath rejected hai. Rescue `give 1` 10 return karta hai, aur chain phir fulfilled hai. Aakhri work counter `add 5` ab chalta hai aur 15 deta hai.

**Kyun ye example?** isse dikhta hai ki rescue route khatam nahi karta.

### Brute force

Ek value, ek code aur ek flag rakho, aur har function ko `try` aur `catch` ke andar await karo. Chalta hai, par flag ki jagah code check karna aasaan galti hai, aur tab code `0` kho jaata hai.

### Optimal

Promise pehle se do mein se ek state rakhta hai. `start` se shuru karo aur har step par jodo: work ke liye `then(ok)`, rescue ke liye `catch(fail)`, both ke liye `then(ok, fail)`. Value return karne wala handler naye promise ko fulfil karta hai, throw karne wala reject karta hai, aur promise return karne wale ke peeche naya promise chalta hai. Jo handler hai hi nahi, wahan outcome bina badle nikal jaata hai. Aakhri promise hi jawab hai.

## Code likho

Input padho, `runRoute` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k) hai aur extra space O(k) hai.

Aam galti: both counter ko `then(ok).catch(fail)` likhna, jisse usi counter par `ok` ka phenka error `fail` sambhal leta hai.

**Chain ki har kadi apne se pehle wali par react karti hai, khud par kabhi nahi.**
