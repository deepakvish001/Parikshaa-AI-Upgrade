## Samasya

**Kaunsi class shelf mein uski width se zyada kabhi nahi aane deti?**

```text
Input   Output
10 5    OK 1 6
1 4     OK 2 0
1 6     NO 2 0
1 1     OK 1 6
2       NO 1 6
3 3
```

Motai 4 aur 6 milkar theek 10 hain, jo allowed hai. Agli kitab refuse hoti hai. Aakhri kitab hatane se 6 jagah khaali hoti hai, aur width 3 bachi hui 4 ko nahi rakh sakti.

## Samasya samjho

- Exact fit allowed hai, aur theek li hui jagah tak resize bhi.
- Khaali jagah width minus li hui jagah hai, isliye kabhi negative nahi.

> **Note:** motai bahut badi ho sakti hai, isliye pehle jodne ke bajay `width - used` se compare karo.

## Hal tak pahuncho

### Example 1: shelf chhoti karna

20 ki shelf lo jisme 9 aur 5 ki kitabein hain. Li hui jagah 14 hai aur 6 khaali. 13 tak resize refuse hota hai. 14 tak chalta hai aur kuch khaali nahi bachta. Aakhri kitab hatane se 5 wapas milte hain, to 5 khaali aur ek kitab baaki.

**Kyun ye example?** wahi ek used number har request ka jawab deta hai.

### Brute force

Sirf kitabon ki list rakho aur li hui jagah chahiye to saari motai jodo. Sahi hai, par har request poori list chalti hai, aur 30000 kitabon par ye dheema kaam hai.

### Optimal

Teen private members rakho: width, li hui jagah aur motai ka `vector`. `place` sirf positive kitab leta hai jo khaali jagah se moti na ho. `takeLast` pop se pehle aakhri motai ghatata hai. `resize` sirf kam se kam li hui jagah jitni width leta hai. Sirf padhne wale methods `const` hain.

## Code likho

Ek `Shelf` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(q) hai.

Aam galti: list se kitab hata dena par li hui jagah ghatana bhool jaana.

**Jo data aapas mein match karna chahiye wo ek hi method mein badle.**
