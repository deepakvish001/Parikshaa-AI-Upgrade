## Samasya

**Kaunsa collection aisi line deta hai jisme pehle aane wala pehle serve ho?**

```text
Input         Output
4             asha
join 1 asha   -
serve 1       0
serve 1
close 2
```

`asha` judti hai aur turant serve ho jaati hai. Agle serve ko khaali line milti hai, aur window 2 band karne par koi nahi jaata.

## Samasya samjho

- Judna peeche hota hai aur serve aage, yaani do alag sire.
- `skip` ek hi passenger ke liye dono sire use karta hai.

> **Note:** khaali line `-` jawab deti hai, aur use band karne par 0 log jaate hain.

## Hal tak pahuncho

### Example 1: ek skip aur ek close

Window 1 par `a b c` hain. `skip` aage se `a` ko uthata hai aur peeche jodta hai, to line `b c a` ho jaati hai. Ab `close 1`: pehle `b` window 2 par jaata hai, phir `c`, phir `a`, aur har ek wahan peeche lagta hai.

**Kyun ye example?** window 2 mein order wahi rehta hai jo window 1 mein tha, kyunki hum hamesha aage wale ko uthate hain.

### Brute force

Ek `ArrayList` rakho, end mein add karo aur serve ke liye `remove(0)` call karo. Jawab sahi hain, par har removal bache hue saare naam khiskata hai, to lambi line mein serve dheema ho jaata hai.

### Optimal

`ArrayDeque` dono siron par constant time mein kaam karta hai. `addLast` jodta hai, `pollFirst` serve karta hai aur `peekFirst` dekhta hai. `skip` ek poll ke baad ek add hai. `closeInto` dohraata hai: aage wale ko poll karo, doosri line mein jodo, ek gino, jab tak ye line khaali na ho. Iterate head se tail chalta hai, to listing ko ulta nahi karna padta.

## Code likho

Ek `TicketLine` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * n) in the worst case because of close, O(1) for the other commands hai aur extra space O(n) hai.

Aam galti: judne ke liye `push` use karna. `push` head par add karta hai, jisse queue stack ban jaati hai aur sabse naya passenger pehle serve hota hai.

**Tail par judo, head se niklo.**
