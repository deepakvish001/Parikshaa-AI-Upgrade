## Samasya

**Ek hi list se har purana packet kaise nikaalein, usi jagah?**

```text
Input   Output
4       1
A 9     9 7
A 2
A 7
S 5
```

Shelf `9 2 7` hai aur aaj `5`. Sirf `2` chhota hai, to ek packet hatta hai aur `9 7` bachta hai.

## Samasya samjho

- Jiska aakhri sahi din `today` ke barabar hai wo rehta hai.
- Wahi list baad mein use hoti hai, to nayi list kaafi nahi.
- Baaki packets ka order nahi badalta.

> **Note:** for-each loop ek iterator hi hai jo dikhta nahi.

## Hal tak pahuncho

### Example 1: do purane packets saath saath

Shelf `1 2 8` hai aur aaj 5. Index wala loop index 0 se `1` hatata hai; `2` khisak kar index 0 par aa jaata hai, loop index 1 par jaata hai aur `2` check hi nahi hota. Iterator mein `next` `1` deta hai, `it.remove()` use hatata hai, aur agla `next` `2` deta hai, wo bhi hatta hai. Bacha: `8`.

**Kyun ye example?** padosi elements hi wo jagah hai jahan seedha loop galat hota hai.

### Brute force

Sahi packets ek nayi list mein jama karo, shelf clear karo aur wapas daalo. Chalta hai, par us kaam ke liye doosri list chahiye jo list khud kar sakti hai.

### Optimal

`Iterator` list mein apni jagah khud yaad rakhta hai. `it.remove()` aakhri `next` wala element hatata hai aur jagah theek kar deta hai, isliye kuch chhootta nahi. Iterator khula ho aur list ko seedha badlo, to agla `next` `ConcurrentModificationException` deta hai. `shelf.removeIf(d -> d < today)` yahi kaam khud karta hai; ginti ke liye pehle aur baad ka size lo.

## Code likho

Input padho, `sweep` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * q) hai aur extra space O(q) hai.

Aam galti: `for (Integer day : shelf)` ke andar `shelf.remove(day)` likhna.

**Jab iterator chal raha ho, hatana sirf iterator ka kaam hai.**
