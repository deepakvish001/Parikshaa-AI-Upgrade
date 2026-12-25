## Samasya

**Kai tez presses ko ek aisi ring mein kaise badlein jisme aakhri name ho?**

```text
Input              Output
1 3                14 1 ravi
10                 40 1 meena
0 press 1 asha     2
4 press 1 ravi
30 press 1 meena
```

Sample 1 mein 4 wala press 10 par due ring se pehle aata hai, isliye wo ring hat jaati hai aur nayi 14 par due hoti hai. 30 wala press bahut baad hai aur 40 par bajta hai.

## Samasya samjho

- Wait ke andar ka press time aur name dono badal deta hai.
- Theek due time par aaya press late hai: ring ho chuki hai.

> **Note:** har button ko apni alag yaaddasht chahiye.

## Hal tak pahuncho

### Example 1: teen tez presses

`wait = 5` lo aur 0, 2, 3 par presses, names `a`, `b`, `c`. Pehla 5 ke liye timer lagata hai. Doosra use hata kar 7 ka lagata hai. Teesra use 8 par le jaata hai. Sirf `c` bajta hai, 8 par.

**Kyun ye example?** isse dikhta hai ki wait aakhri press se ginte hain, pehle se nahi.

### Brute force

Har press store karo aur baad mein use usi button ke agle press se milao ki beech mein shaant gap tha ya nahi. Isko poora future chahiye aur ye `fn` sahi time par call nahi kar sakta.

### Optimal

`debounce` `timer` aur `last` declare karta hai, aur ek function return karta hai jo unhe closure mein rakhta hai, to har ghanti ki apni jodi hai. Call name rakhti hai, purana timer hatati hai aur naya lagati hai. Timer chalne par `fn` se pehle `timer = null` hota hai. `cancel` hata kar reset karta hai; `flush` tabhi bajata hai jab kuch ruka ho.

## Code likho

Input padho, `debounce` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * m) hai aur extra space O(m) hai.

Aam galti: ring ya `cancel` ke baad id reset karna bhool jaana, phir baad ka `flush` dobara bajata hai.

**Debounce bas ek timer aur ek yaad ki hui value hai, har returned function ki apni.**
