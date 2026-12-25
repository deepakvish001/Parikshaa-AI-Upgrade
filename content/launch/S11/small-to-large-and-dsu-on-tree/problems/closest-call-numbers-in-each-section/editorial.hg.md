## Samasya

**Har subtree ke liye do call numbers ka sabse chhota difference aur us difference wale pairs ki ginti batao.**

```text
Input      Output
4          2 2
1 1 3      0 0
8 2 10 6   4 1
           0 0
```

Sample 1 me root ke paas 2, 6, 8 aur 10 hain. Pairs (6, 8) aur (8, 10) ka difference 2 hai, aur koi pair isse paas nahi, to jawab `2 2` hai.

## Samasya samjho

- Saare numbers alag hain, to pair hone par `d` kam se kam 1 hai.
- Minimum sirf sorted order ke do padosi hi de sakte hain.
- Ek file wala subtree `0 0` print karta hai.

> **Note:** Parent ka number child se chhota hai, to `n` se `1` tak ka loop pehle children poore karta hai.

## Hal tak pahuncho

### Example 1: ek number jo sabse paas wale pair ko todta hai

Set 10, 20, 30 me d = 10 aur k = 2 hai. 15 jodo. Pair (10, 20) ab padosi nahi raha, par naye gaps 5 aur 5 hain. To d 5 ho jaata hai aur k = 2, purani ginti ka koi matlab nahi.

**Kyun ye example?** Isse dikhta hai ki toote hue pair ko hatane ke liye alag kaam nahi chahiye.

### Brute force

Har subtree ke numbers sort karo. 50000 sections ki chain me ye karib 1.25 billion numbers sambhalta hai.

### Optimal

Har section ke liye ek ordered set aur uske `d` aur `k` rakho. Sabse bade set ko uske `d` aur `k` ke saath le lo, aur baaki sets ke numbers ek ek karke daalo. Jo pair aakhir me sabse paas hai, wo apne doosre number ke aate waqt padosi hota hai, isliye predecessor aur successor check karne se mil jaata hai. Toota hua pair dono naye pairs se bade gap wala tha: agar uska gap best `d` tha, to naye gaps `d` se chhote hain aur ginti reset karte hain. `d` se chhota gap `k = 1` karta hai, barabar gap 1 jodta hai. Chhote set ke apne `d` aur `k` use nahi hote, kyunki uske pairs daalte waqt phir mil jaate hain. Ek number karib 16 baar se zyada nahi chalta.

## Code likho

Input padho, `closestPairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:closest-call-numbers-in-each-s-run]]

Time complexity O(n log² n) hai aur extra space O(n) hai.

Aam galti: dono sets ki ginti jodna aur phir bhi numbers daalna, jisse wahi pairs do baar ginte hain.

**Ek nayi value sirf do candidate pairs banati hai, apne do padosiyon ke saath.**
