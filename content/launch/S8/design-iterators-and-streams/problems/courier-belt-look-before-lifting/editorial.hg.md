## Samasya

**Aisi belt par agla parcel dekhne ka tareeka jodo jo sirf parcel de sakti hai.**

```text
Input      Output
2 6        7
7 4        7
peek       7
peek       1
next       4
has_next   0
next
has_next
```

Pehla peek belt se 7 leta hai aur pakad kar rakhta hai. Doosra peek aur next dono usi 7 ko use karte hain. Phir 4 liya aur diya jaata hai, aur kuch nahi bachta.

## Samasya samjho

- Belt ke paas sirf `more` aur `take` hain.
- Peek kiya hua parcel belt se utar chuka hai par `next` ka intezaar kar raha hai.
- Kuch baaki na ho to `peek` aur `next` `-1` lautate hain.

> **Note:** `has_next` ko pakda hua parcel bhi ginna chahiye.

## Hal tak pahuncho

### Example 1: aakhri parcel ko peek karna

Belt par ek parcel hai, 9. peek use le leta hai, to belt ab khali hai. has_next phir bhi sach hai, kyunki 9 slot me baitha hai. next 9 lautata hai aur slot khali ho jaata hai.

**Kyun ye example?** Belt khali hai jabki parcel abhi baaki hai. Zyada galtiyan yahin hoti hain.

### Brute force

Shuru me poori belt list me utaar lo aur list par chalo. Ye tez hai, par saare parcels memory me rakhta hai aur kabhi khatam na hone wali belt par nahi chalta.

### Optimal

Ek slot rakho. Kisi method ko agla parcel chahiye aur slot khali hai, to belt se ek lekar slot me rakho. `peek` slot lautata hai, `next` lautakar khali karta hai, aur `has_next` slot ya belt dekhta hai. Har kaam ek step, aur memory me ek item.

## Code likho

Ek `PeekingBelt` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:courier-belt-look-before-lifti-run]]

Time complexity O(1) per operation hai aur extra space O(1) hai.

Aam galti: `has_next` me sirf belt se poochna, jisse pakda hua parcel bhool jaata hai.

**Ek-taraf wale source me aage dekhne ke liye theek ek item pakad kar rakho.**
