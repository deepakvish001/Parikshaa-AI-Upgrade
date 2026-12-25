## Samasya

**Bill ke liye `+` kaise chale ki koi bhi side na badle?**

```text
Input           Output
3 6             ok
put 1 peda 2    ok
put 2 barfi 1   ok
put 2 peda 3    barfi x 1, peda x 5
add 1 2 3       peda x 2
show 1          cannot
plus 3 5
```

Bill 1 aur 2 jodkar bill 3 mein daale gaye, jisme barfi 1 aur peda 5 hain. Bill 1 abhi bhi 2 pede dikhata hai, aur number 5 jodna fail hota hai.

## Samasya samjho

- `+` ka result alag object hai jiska apna dict hai.
- Equality names aur totals dekhti hai, `put` ka order nahi.
- Right side par number ho to ant mein `TypeError` aana chahiye.

> **Note:** ye tab bhi sach hai jab ek side khaali ho.

## Hal tak pahuncho

### Example 1: khaali bill jodna

Bill 1 mein halwa 2 hai, bill 2 khaali. `add 1 2 3` ko halwa 2 wala teesra object banana hai. Phir `put 3 halwa 1` se bill 3 mein 3 dikhta hai, aur bill 1 mein abhi bhi 2. Jo shortcut bill 1 ko hi lauta de, wo dono mein 3 dikhayega.

**Kyun ye example?** khaali side wahi jagah hai jahan aalsi code purana object pakda deta hai.

### Brute force

Har bill ko entries ki list rakho aur har baar name wise jodo. 30 names par theek hai, par class `+` ya `==` support nahi karegi.

### Optimal

Har bill ka apna dict hai, name se quantity. `__add__` pehle type check karta hai aur anjaan ke liye `NotImplemented` lautata hai, jisse Python `TypeError` raise karta hai. Warna naya `Bill` banakar dono taraf ke har item par `put` chalata hai, to same names jud jaate hain. `__eq__` do dicts compare karta hai, aur `__str__` names sort karta hai.

## Code likho

Ek `Bill` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * 30 log 30) hai aur extra space O(k * 30) hai.

Aam galti: `{**a, **b}` se merge karna, jo same name ki quantity jodne ke bajay badal deta hai.

**Operator numbers jaisa behave kare: naya result, purani values waisi ki waisi.**
