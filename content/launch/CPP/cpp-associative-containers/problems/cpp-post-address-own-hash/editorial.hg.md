## Samasya

**Unordered container ko kaise samjhayein ki alag tarah likhe do address ek hi darwaza hain?**

```text
Input      Output
6          1
1 Lake 4   2
1 LAKE 4   1
1 lake 5   2
2 laKe 4   2
3 lake 4   0
2 Lake 4   1 1
```

`Lake 4` aur `LAKE 4` ek hi count mein jud kar 2 bante hain. `lake 5` ka apna count hai. House 4 par delivery ke baad ek address par chitthi bachti hai aur ek delivery likhi jaati hai.

## Samasya samjho

- Case sirf street mein ignore hota hai; house number theek match hona chahiye.
- Sawal ya khaali delivery se address add nahi hona chahiye.

> **Note:** hash aur equality ko sameness ka ek hi idea follow karna hai.

## Hal tak pahuncho

### Example 1: do spellings

`Park 9` ki chitthi store hai. Ab `PARK 9` ki aati hai. Uska hash `park` aur `9` se banta hai, pehle jaisa, to container usi bucket mein dekhta hai. `AddressEq` `park` ko `park` se aur `9` ko `9` se compare karta hai, barabar paata hai, aur nayi key banane ke bajay count 2 kar deta hai.

**Kyun ye example?** isme hash aur equality ka mel zaroori hai.

### Brute force

List rakho aur har naye address ko saare stored wale se compare karo. Hazaaron addresses par ye karodon comparisons hain.

### Optimal

Street ki lower-case copy banao. Hash mein us copy ka `hash<string>` lo, bade odd number se multiply karo aur house ka hash jodo. Equality mein house numbers aur lower-case streets compare karo. Tab keys kai buckets mein phailti hain, aur har step average constant time leta hai.

## Code likho

Ek `AddressHash` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) on average hai aur extra space O(n) hai.

Aam galti: jaisa likha hai waisa hi hash karna, jisse barabar keys alag buckets mein jaati hain, ya sirf house number hash karna, jisse ek bucket mein hazaaron streets aa jaati hain aur har step un sab par chalta hai.

**Barabar keys to barabar hash; alag keys to ho sake alag hash.**
