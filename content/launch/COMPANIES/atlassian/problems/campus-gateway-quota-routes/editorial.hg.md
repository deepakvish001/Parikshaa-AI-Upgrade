## Samasya

**Har request ko us best matching route par bhejo jiske time window me jagah ho.**

```text
Input                   Output
10 6                    ADDED
ADD /mess/menu food 1   ADDED
ADD /mess/* help 1      food
CALL 0 /mess/menu       help
CALL 1 /mess/menu       ERR limit
CALL 2 /mess/menu       food
CALL 10 /mess/menu
```

Pehli request exact route par jaati hai. Doosri use full paati hai aur `/mess/*` par jaati hai. Time 10 par purani request window se bahar hai.

## Samasya samjho

- `*` ek word hai, `**` aakhir ke ek ya zyada words.
- Priority us pehle word par tay hoti hai jahan do patterns alag hain.
- Full route chhoda jaata hai, aur sirf lene wala route request ginta hai.

> **Note:** Search ka order hi priority rule hai, to sort ki zaroorat nahi.

## Hal tak pahuncho

### Example 1: exact word ke neeche band raasta

`/a/b/c` aur `/a/*/d` add karo. `/a/b/d` ki request pehle `b` me jaati hai, wahan `d` nahi milta, wapas aakar `*` wali branch leti hai.

**Kyun ye example?** Isse dikhta hai ki search ko wapas aana aana chahiye.

### Brute force

Har request par har route check karo aur matches sort karo. 10000 routes aur 10000 requests par 10^8 checks hain.

### Optimal

Words par trie rakho, node par khatam hone wale pattern ke liye route slot aur `**` ke liye tail slot. Path par chalo: pehle exact word, phir `*`, phir tail. Route tabhi lo jab uski queue purane times hata kar bhi jagah de; warna search aage badhe.

## Code likho

Ek `Router` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:campus-gateway-quota-routes-run]]

Time complexity O(q · 2^d) for paths of d words hai aur extra space O(q · d) hai.

Aam galti: pehle full match par hi `ERR limit` lautana, jaise ek saada router karta.

**Priority ke order me dhoondo, aur full route ko mana karne do.**
