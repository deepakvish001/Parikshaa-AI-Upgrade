## Samasya

**Ek dal aur ek sabzi ki kaunsi jodiyan budget mein aati hain, dal ke order mein?**

```text
Input       Output
2 2 50      3
toor 20     toor aloo
chana 35    toor paneer
aloo 15     chana aloo
paneer 30
```

toor 20 ki hai, to dono sabzis fit hain, paneer ke saath bilkul 50. chana 35 ki hai, to sirf aloo fit hai.

## Samasya samjho

- Har dal har sabzi ke saath aazmai jaati hai.
- Budget ke barabar jod bhi fit hai.
- Dal group tay karti hai, sabzi group ke andar jagah.

> **Note:** dono lists ki length barabar hona zaroori nahi.

## Hal tak pahuncho

### Example 1: do dals aur do sabzis

Dals 5 aur 9 ki, sabzis 4 aur 7 ki, budget 13. Pehli dal ke jod 9 aur 12 hain, to dono jodiyan rehti hain. Doosri dal ke 13 aur 16 hain, to sirf pehli jodi rehti hai. Teen jodiyan isi order mein aati hain.

**Kyun ye example?** isme ek jod bilkul budget par hai aur ek usse thoda upar.

### Brute force

Dals par loop, uske andar sabzis par loop, aur uske andar `if` ke saath `append` likho. Wahi `d * s` tests hote hain, bas zyada lines mein.

### Optimal

Comprehension mein kai `for` ho sakte hain. Wo left se right nest hote hain, jaise ek ke neeche ek likhe hon: `for dal, p in dals` bahar wala loop hai aur `for sabzi, q in sabzis` andar wala. `if` sabse ant mein aata hai aur `p`, `q` dono use kar sakta hai. Aage wala expression tuple hai, isliye use round brackets chahiye.

## Code likho

Input padho, `thali_pairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(d * s) hai aur extra space O(d * s) hai.

Aam galti: `zip` lagana, jo dono lists par saath chalta hai aur sirf same position wali jodiyan dekhta hai.

**Comprehension ke `for` left se right padho: bahar se andar.**
