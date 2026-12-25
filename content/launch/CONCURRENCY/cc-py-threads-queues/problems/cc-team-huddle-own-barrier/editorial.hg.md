## Samasya

**Aisa barrier kaise banate hain jo baar baar chale, aur toot kar theek bhi ho sake?**

```text
Input   Output
1 3     0 2
3       1 0 1:0 2:1 3:2
a 1 2   0 1
a 1 1
a 1 1
```

Size 3 hai. Pehle do sote hain. Teesra `on_full` call karta hai, round khatam karke unhe jagata hai, to teeno apni jagah ke saath nikalte hain. Chautha naye round mein akela wait karta hai.

## Samasya samjho

- Ek step mein ek se zyada poore rounds nikal sakte hain.
- `-1` matlab us player ka round hua hi nahi.
- `abort` `reset` tak rehta hai; akela `reset` bas aadha bhara round phenk deta hai.

> **Note:** jagah aate hi tay hoti hai, jaagne ke baad dobara mat padho.

## Hal tak pahuncho

### Example 1: agle round ka tez player

Size 2, teen players ek saath aate hain. Player 1 sota hai. Player 2 round bharta hai aur player 1 ko jagata hai. Player 1 ke chalne se pehle player 3 aa jaata hai, to count phir 1 hai. Player 1 apna round object dekhta hai, done paata hai aur nikal jaata hai.

**Kyun ye example?** count ka test player 1 ko wapas sula deta.

### Brute force

Threads ke bina har huddle ki waiting list expected lines deti hai. Wo trap nahi dikha sakti, kyunki list kabhi der se nahi jaagti.

### Optimal

Har round ek chhota object hai jisme `done` aur `ok` hain. `arrive` condition ke andar apna round aur jagah padhta hai. Aakhri player `on_full` call karta hai, round ko sahi mark karta hai, naya object rakhta hai, count 0 karta hai aur `notify_all` karta hai. Baaki sab `mine.done` par loop karte hain. `abort` aur `reset` round ko isi tarah `ok` false ke saath khatam karte hain; sirf `broken` flag alag hai, aur use sirf naye aane wale padhte hain.

## Code likho

Ek `Huddle` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * size) hai aur extra space O(h * size) hai.

Aam galti: jaagne ke baad koi shared field padhna, jaise count ya broken flag, jo tab tak kisi aur pal ki baat batata hai.

**Sone wale ko sirf apne round ke baare mein poochhna chahiye.**
