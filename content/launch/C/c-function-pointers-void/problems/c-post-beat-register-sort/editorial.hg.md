## Samasya

**Pointers wale arrays ko letters ka case ignore karke sort aur search kaise karein?**

```text
Input             Output
4 3 3             2 4 3 1
pune 2            agra Pune Surat
Agra 1            2 2 3
PUNE 5            3 0 0
goa 7             -1
Pune agra Surat
pune SURAT goa
```

Sample 1 mein Pune ki dono spellings ek town hain, isliye uske do parcels saath khade hain, zyada priority pehle. Register mein Pune position 2 par hai.

## Samasya samjho

- Arrays mein pointers hain; parcels aur names apni jagah rehte hain.
- Sirf case ignore hota hai, length nahi: `ab`, `abc` se pehle aata hai.
- `bsearch` ko di gayi key register ke element jaisi dikhni chahiye.

> **Note:** comparator element ka address dekhta hai, element khud nahi.

## Hal tak pahuncho

### Example 1: teen names sort karna

"Ooty", "erode" aur "Karur" ke pointers ka array lo. `qsort` comparator ko do slots ke address deta hai. `const char * const *` mein cast karke ek `*` lagane par words milte hain. Case ignore karke erode, karur se pehle aur karur, ooty se pehle hai, to teen pointers ki jagah badalti hai jabki memory mein letters nahi hilte.

**Kyun ye example?** sirf array ke slots badle, isiliye extra `*` chahiye.

### Brute force

Poochhe gaye town ko register ke har name se compare karo. 30000 names aur 30000 sawaal par nabbe crore tak word comparisons hote hain.

### Optimal

`cmpText` ek baar likho, `unsigned char` par `tolower` ke saath. `cmpBeat` aur `cmpParcel` mein arguments ko slot address ke type mein cast karo aur ek baar dereference karo. `beatOf` mein key ke roop mein `&town` do, taaki wahi `cmpBeat` chale, aur position ke liye result mein se array ghatao.

## Code likho

Input padho, `cmpParcel` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O((n + m) log(n + m) + q log m) hai aur extra space O(n + m) hai.

Aam galti: comparator ke argument ko seedha `const char *` mein cast karna; phir pointer ke bytes letters ki tarah padhe jaate hain.

**Poochho ek element kya hai; comparator ko theek usi ka pointer milta hai.**
