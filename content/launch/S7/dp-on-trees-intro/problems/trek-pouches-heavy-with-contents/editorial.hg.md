## Samasya

**Un bags ko gino jinka full weight, andar ke saare saamaan ke saath, limit se zyada hai.**

```text
Input       Output
5 10        2
2 3 9 4 8
1 1 2 2
```

Bag 4 aur 5 bag 2 ke andar hain, to wo 15 gram ho jata hai. Bag 1 me bag 2 aur 3 hain aur wo 26 tak pahunchta hai. Sirf yahi do limit 10 paar karte hain.

## Samasya samjho

- Bags ek tree banate hain, aur `parent[i]` wo bag hai jo bag `i` ke seedha bahar hai.
- Full weight ka matlab bag khud aur uske andar kisi bhi depth ka sab kuch.
- Theek `limit` gram abhi bhi allowed hai.

> **Note:** Parent ka number hamesha andar wale bag se chhota hai. Isi order ki wajah se ek ulta pass saara kaam kar deta hai.

## Hal tak pahuncho

### Example 1: ek chain aur ek extra pouch

4 bags lo jinke weights 1, 2, 3, 4 aur parents 1, 1, 2 hain. Totals 1, 2, 3, 4 se shuru karo. Bag 4 apna 4 bag 2 me jodta hai, wo 6 ho jata hai. Bag 3 apna 3 bag 1 me jodta hai, wo 4 hota hai. Bag 2 apna 6 bag 1 me jodta hai, wo 10 ho jata hai.

**Kyun ye example?** Bag 2 ko apna total upar bhejne se pehle bag 4 milna chahiye. Isse dikhta hai ki ulta kyun chalte hain.

### Brute force

Har bag ka wazan uske bahar wale har bag me ek ek karke jodo. 100000 bags ki ek seedhi chain me ye karib 5 billion additions hain, jo bahut slow hai.

### Optimal

Kisi bag ka full weight sirf uske andar wale bags par tika hai, aur un sabke number bade hain. Isliye bag n se bag 2 tak chalo. Jab kisi bag par pahunchte ho, uska total pura ho chuka hota hai, aur use parent ke total me jod do. Aakhir me limit se upar wale totals gino. Recursion ki zarurat nahi.

## Code likho

Input padho, `heavyBags` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:trek-pouches-heavy-with-conten-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: bag 2 se bag n ki taraf chalna. Tab bag apna total upar bhej deta hai jabki uske andar wale bags abhi aaye hi nahi.

**Subtree sum node aur uske children ke sums ka jod hai, isliye pehle children pure karo.**
