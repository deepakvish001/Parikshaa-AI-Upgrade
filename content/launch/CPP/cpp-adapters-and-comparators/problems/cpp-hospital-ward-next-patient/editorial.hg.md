## Samasya

**Jab patients ke level badalte hain ya wo chale jaate hain, priority queue unhe kaise serve kare?**

```text
Input   Output
7       3
A 5 2   9
A 3 2   5
C 5 2   waiting 0
N
A 9 8
N
N
```

Same level par change patient 5 ko patient 3 ke peeche kar deta hai. Isliye pehle 3, phir 9, phir 5 bulaye jaate hain.

## Samasya samjho

- `waiting` patients ginta hai, heap ki entries nahi.
- Har maana gaya change setting ka naya time hai.

> **Note:** heap sirf top dikhata hai, isliye purani entries wahin pehchanni padti hain.

## Hal tak pahuncho

### Example 1: purani entry jo sahi dikhti hai

Patient 4 ko level 6 par admit karo, phir patient 8 ko level 6 par. 4 ko 2 karo aur wapas 6. Ab heap mein patient 4 ki level 6 wali do entries hain. Pehli wali patient 8 se purani hai par stale hai, kyunki map mein 4 ka naya number hai. Isliye pehle 8 bulaya jaata hai.

**Kyun ye example?** sirf level check karte to stale entry chal jaati.

### Brute force

Map rakho aur har call par saare waiting patients dekho. 30000 operations par worst case mein karodon steps hote hain.

### Optimal

Jab bhi level set ho, chalte number ke saath entry push karo aur wo number patient ke liye rakh lo. `leave` bas patient ko map se mitata hai. `next` tab tak pop karta hai jab tak top entry ka number rakhe hue number ke barabar na ho, phir patient ko mita kar id deta hai. Har entry ek baar push aur zyada se zyada ek baar pop hoti hai, isliye sab operations milkar O(q log q) ke hain.

## Code likho

Ek `Ward` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q log q) hai aur extra space O(q) hai.

Aam galti: level dekh kar fresh aur stale pehchanna.

**Heap ke beech se delete mat karo; mark karo, aur top par skip karo.**
