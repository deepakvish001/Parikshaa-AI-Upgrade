## Samasya

**Office 1 se office n tak ki wo sabse chhoti route length batao jo shortest se strictly badi ho.**

```text
Input   Output
4 4     8
1 2 2
2 4 3
1 3 4
3 4 4
```

Office 4 tak ke routes ki lengths 5, 8, 9 aur aage hain. 5 se upar sabse chhoti 8 hai.

## Samasya samjho

- Sadkein dono taraf chalti hain aur baar baar use ho sakti hain.
- Barabar lengths ek hi baar ginti hain, to do shortest routes kaam nahi aate.
- `-1` ka matlab hai ki office `n` tak pahuncha hi nahi ja sakta.

> **Note:** Wapas aana allowed hai, isliye koi bhi route hai to usse lamba route bhi hai.

## Hal tak pahuncho

### Example 1: ek seedhi sadak aur ek do step ka raasta

3 offices lo: sadak 1-3 length 7, 1-2 length 2 aur 2-3 length 2. Office 3 ko pehle 7 milta hai. Baad me office 2 wala raasta 4 deta hai. Purana 7 khona nahi chahiye: wo doosri length ban jaata hai. Pehle 2 jaakar lautne wala route 8 ka hai, jo 7 se lamba hai.

**Kyun ye example?** Isse dikhta hai ki pehle mili length aakhir me doosri ban sakti hai.

### Brute force

Har office ki do sabse chhoti lengths rakho aur jab tak kuch badle, saari sadkein dekhte raho. 20000 offices ki ek line me 20000 sadkon par hazaron rounds lagte hain, yaani crore se bhi bahut zyada steps.

### Optimal

Kisi office tak ka doosra best route kisi neighbour ke best ya doosre best route me ek sadak jodne se banta hai. Isliye har office par do numbers kaafi hain. Priority queue se lengths badhte kram me nikalo. Naya total best se chhota ho to purana best second ban jaata hai. Dono ke strictly beech ho to wahi second banta hai. Dono case me push karo. Office ki second length se badi entry purani hai, use chhod do.

## Code likho

Input padho, `secondRoute` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-post-van-second-shorte-run]]

Time complexity O((n + m) log n) hai aur extra space O(n + m) hai.

Aam galti: best ke barabar total ko second length bana dena. Jawab strictly lamba hona chahiye.

**k-th best path ke liye har node par ek ki jagah k values rakho.**
