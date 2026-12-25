## Samasya

**Wo sabse kam shuruaati paisa batao jisse saare counters ke saare orders ho sakein.**

```text
Input        Output
3            3
2 5 2 1 20
1 8 6
2 3 1 0 4
```

Sample 1 me counter 3 ko 3 rupaye chahiye aur wo box me 2 badhata hai. Isse counter 1 shuru ho jaata hai, jise 5 chahiye aur jo 16 kamaata hai. Counter 2, ghaate wala order, aakhir me jaata hai.

## Samasya samjho

- `r` wapas aane se pehle `c` chahiye.
- Counters ko jaise chaho milao; ek counter ke andar order fix hai.
- Jawab lagbhag `10^14` ho sakta hai.

> **Note:** Har counter par ek order ho to ye sorting ka sawaal hai: pehle faayde wale, sasta pehle; phir ghaate wale, zyada lautane wala pehle.

## Hal tak pahuncho

### Example 1: chhota ghaata jo bade faayde ko rokta hai

Ek counter me (6, 1) aur (0, 30), doosre me (4, 5). Chipkane par pehli jodi 6 maangti hai aur 25 kamaati hai. Doosra 4 maangta hai aur 1 kamaata hai. Doosra pehle karo: start 4 par box 5, 6 se kam, to start 5 hai.

**Kyun ye example?** Isse dikhta hai ki tulna single order ki nahi, block ki hoti hai.

### Brute force

Lists ko milane ke saare tareeke try karo, har position yaad rakhkar. Positions list lengths ka product hain, bahut zyada.

### Optimal

Orders ke kisi bhi run ko do numbers se batao: shuru karne ko chahiye paisa aur net change. Do runs lagataar hon to need `max(a, b − net_a)`. Free runs ke liye upar wala sorting rule sahi hai. List ke andar agar koi run apne theek aage wale run se pehle aana chahta hai, to dono ke beech kuch na rakhna best hai, to unhe chipkao. Stack ye ek pass me karta hai. Uske baad har list pehle se sorted hai, to saare blocks ek saath sort karne se har list ka order bana rehta hai. Unpar chalo aur sabse badi kami rakho.

## Code likho

Input padho, `minCash` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:shared-cash-box-three-counter-run]]

Time complexity O(T log T), T is the number of orders hai aur extra space O(T) hai.

Aam galti: har baar sabse achha front order chunna. Bura front order ek zabardast order chhupa sakta hai.

**Jab fixed order greedy order se ladta hai, to tukdon ko chipkao aur greedy blocks par chalao.**
