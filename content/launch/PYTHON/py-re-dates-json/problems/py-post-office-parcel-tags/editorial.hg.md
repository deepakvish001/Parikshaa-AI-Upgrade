## Samasya

**Label ke shuru mein khade tag ke teen parts kaise padhte hain?**

```text
Input               Output
3                   KP 42 7
KP-0042/7 fragile   NO
to KP-0042/7        AB 1200 15
AB-1200/15          good=2
```

Label 1 aur 3 poore tag se shuru hote hain, isliye unke parts print hote hain. Label 2 `to` se shuru hota hai, isliye `NO`, aur sahi labels ki ginti 2 hai.

## Samasya samjho

- Tag pehle character se shuru hona chahiye.
- Bag ke baad space aata hai ya kuch nahi.

> **Note:** free note mein kuch bhi ho sakta hai, doosra tag bhi.

## Hal tak pahuncho

### Example 1: aage badhta hua tag

`RT-0150/42 parcel` lo. `re.match` position 0 se shuru karta hai: do capitals `RT`, dash, digits `0150`, slash, digits `42`. Agla character space hai, to check pass. Groups `RT`, `0150` aur `42` hain, aur `int` aakhri do ko 150 aur 42 bana deta hai. `RT-0150/421` mein bag `42` leta hai, phir space ki jagah `1` dikhta hai, aur match fail ho jaata hai.

**Kyun ye example?** ye dikhata hai ki pattern ko aage wala character bhi dekhna padta hai.

### Brute force

Pehla word kaato, `/` par todo, aur length, dash, capitals aur har digit haath se check karo. Speed utni hi hai, par lines bahut hain, aur har line par koi case bhoolne ka chance hai.

### Optimal

Regular expression shakal ko ek hi baar likh deta hai. Round brackets chahiye wale parts ko mark karte hain, aur `m.group(1)` pehla part padhta hai. `re.match` sirf shuru mein dekhta hai. Lookahead `(?= |$)` space ya ant maangta hai par use apne andar nahi leta. Kuch fit na ho to result `None` hota hai, isliye `group` se pehle check karo.

## Code likho

Input padho, `read_tag` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total length) hai aur extra space O(1) hai.

Aam galti: `re.search` use karna, jo label ke beech mein bhi tag dhoondh leta hai.

**`match` shuruaat pakka karta hai; ant tumhara kaam hai.**
