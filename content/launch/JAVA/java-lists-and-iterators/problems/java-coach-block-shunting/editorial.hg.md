## Samasya

**List ke ek poore block ko usi list mein kaise hilayein ya hatayein?**

```text
Input            Output
5 2              5 13 15
11 12 13 14 15   3 13 15
F 3 4            13 12 15
D 2 3
```

Pehli command 13 aur 14 ko aage laati hai. Doosri nayi train par chalti hai, isliye positions 2 aur 3 se 14 aur 11 alag hote hain.

## Samasya samjho

- Positions 1 se ginte hain, par `subList` 0 se ginta hai aur end ko chhodta hai: block `subList(l - 1, r)` hai.
- Driver apna reference rakhta hai, isliye nayi list banakar parameter mein daalne se kuch nahi badalta.

> **Note:** coach numbers repeat ho sakte hain, isliye block sirf positions se pehchana jaata hai.

## Hal tak pahuncho

### Example 1: beech ka block hilana

Train 1 2 3 4 5 aur `B 2 3` lo. View mein 2 3 dikhta hai. Use `block` mein copy karo. View clear karo, train 1 4 5 ho jaati hai. `block` ant mein jodo: 1 4 5 2 3.

**Kyun ye example?** ye dikhata hai ki copy clear se pehle honi chahiye; `clear` ke baad view khaali hai.

### Brute force

Ek coach hatao aur doosre end par jodo, baar baar. Har call 30000 tak entries shift karti hai, aur block mein 30000 tak coaches ho sakte hain. 2000 commands par ye bahut dheema hai.

### Optimal

`subList` usi list ki window hai, copy nahi. Uska maal copy karo, phir window ko `clear()` karo: block ek hi shift mein list se nikal jaata hai. Aakhir mein copy ko index 0 par ya ant mein `addAll` karo. Har command ab train par ek chakkar hai. List mein seedha jodne ke baad purani view kabhi mat chhuo: wo `ConcurrentModificationException` deti hai.

## Code likho

Input padho, `shunt` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * n) hai aur extra space O(n) hai.

Aam galti: `train.removeAll(block)` call karna, jo block ke bahar ke barabar numbers bhi hata deta hai.

**Sublist ek view hai: use clear karo to asli list se wo range kat jaati hai.**
