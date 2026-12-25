## Samasya

**Register ke har hisse me kitne titles kam se kam m baar aate hain, ye batao.**

```text
Input           Output
7 4 2           2
3 5 5 5 3 7 5   1
1 7             1
3 6             0
2 4
4 6
```

Poore register me title 3 do baar, title 5 chaar baar aur title 7 ek baar hai. m = 2 par jawab 2 hai. Agla hissa 1..4 hai, jisme sirf title 5 dohraata hai, to jawab 1 hai.

## Samasya samjho

- Title ek hi baar ginta hai, chahe kitni baar aaye.
- Har sawaal me wahi m hai.
- `x` aur `y` ko pehle pichhle jawab se decode karna padta hai.

> **Note:** Decoding ki wajah se agla sawaal padhne se pehle pichhla jawab dena hi padta hai.

## Hal tak pahuncho

### Example 1: chaar appearances wala ek title

Ek title entries 2, 5, 6 aur 9 par hai, m = 2, aur hissa 4..10. Andar 5, 6 aur 9 hain. Entry 6 aur 9 ki pichhli appearance 5 ya baad me hai, to dono kam se kam doosri hain: ginti 2. Sirf entry 9 ki doosri pichhli appearance, entry 5, bhi andar hai: 1 ghatao. Title ek baar gina gaya.

**Kyun ye example?** Pehli ginti doosri se aage ki har appearance ginti hai, aur doosri ek chhod kar sab hata deti hai.

### Brute force

Har sawaal me hisse ke titles dobara gino. Lambe hisson par ye 750 million steps hain.

### Optimal

l..r ke andar, demand wale title ki theek ek entry uski m-vi appearance hoti hai. Entry kam se kam m-vi hai agar uski (m-1)-vi pichhli appearance l ya baad me hai, aur m-vi se aage hai agar m-vi pichhli bhi l ya baad me hai. To jawab hai l..r ki wo entries jinki pehli value kam se kam l hai, minus wo jinki doosri value kam se kam l hai. Dono values sawaalon se pehle pata hain, to har ek par merge sort tree banao. Ek sawaal O(log n) nodes leta hai aur har node me ek binary search.

## Code likho

Input padho, `popularTitles` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:titles-issued-many-times-locke-run]]

Time complexity O((n + q log n) log n) hai aur extra space O(n log n) hai.

Aam galti: kaafi pichhli appearances wali har entry ginna aur baad wali na hatana.

**Values ginne ke liye har value ki ek entry chuno aur use saved positions ki shart se pehchano.**
