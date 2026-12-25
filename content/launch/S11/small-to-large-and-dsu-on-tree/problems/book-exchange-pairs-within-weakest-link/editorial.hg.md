## Samasya

**Un pairs ko gino jinke sizes ka fark unke beech ke sabse kamzor route se zyada na ho.**

```text
Input      Output
4          4
5 9 6 20
1 2 4
2 3 3
3 4 15
```

Chaar pairs fit hain. Pairs (1,4) aur (2,4) value 3 wale route ko paar karte hain aur unka fark usse bahut zyada hai.

## Samasya samjho

- Do libraries ke beech path ek hi hai.
- Sirf us par sabse chhoti route value aur dono sizes ka fark matter karta hai.
- Path ke beech wali libraries ka match hona zaroori nahi.

> **Note:** Har pair theek ek baar ginta hai, jis waqt uski do libraries connect hoti hain.

## Hal tak pahuncho

### Example 1: ek chhota path

Path par sizes 4, 12, 6 aur route values pehle 9 phir 7 lo. Pehle value 9 jodo: |4-12| = 8 fit, count 1. Phir value 7: library 3 group {4, 12} se milti hai; 6 se 4 aur 12 dono 7 ke andar hain. To do aur pairs, kul 3.

**Kyun ye example?** Isse dikhta hai ki sabse kamzor route hi pair ko jodne wala hota hai.

### Brute force

Har library se tree ghoomo. 30000 libraries par ye lagbhag 4.5 guna 10^8 pairs hain, bahut slow.

### Optimal

Routes mazboot se kamzor sort karo aur union-find se groups jodo. Merge ke waqt current route dono groups ke aar-paar har path ka sabse kamzor hai. To chhote group ke har size ke liye bade group me range wale sizes gino, phir unhe jodo. Sorted lists se ye seedha hota hai. Ye bhi dekho ki har group final merged order me ek block hai, to saare range counts ek Fenwick sweep se nikal sakte hain.

## Code likho

Input padho, `exchangePairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:book-exchange-pairs-within-wea-run]]

Time complexity O(n log² n) hai aur extra space O(n log n) hai.

Aam galti: chhote group ko ginte-ginte insert karna, jisse uske apne pairs dobara gin jaate hain.

**Edges mazboot se kamzor jodo, to pair ka sabse kamzor edge wahi hai jo use jodta hai.**
