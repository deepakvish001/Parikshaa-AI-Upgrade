## Samasya

**Trail ko achhe stages me kaatne ke tareeke gino.**

```text
Input     Output
4         5
1 3 2 4
```

Heights 1 3 2 4 me height 4 wala point us stage ko khatam kar sakta hai jo point 1, 3 ya 4 se shuru ho, par point 2 se nahi, kyunki us stage me baad me 2 aata hai jo 3 se neeche hai.

## Samasya samjho

- Stage apne kisi sabse neeche point se shuru aur kisi sabse oonche point par khatam hota hai.
- Har point theek ek stage me hai.
- Jawab modulo `1000000007` print hota hai.

> **Note:** Dono niyam stage ke alag alag siron ke baare me hain, to unhe do alag structures se check kar sakte hain.

## Hal tak pahuncho

### Example 1: beech me ek ooncha point

Heights 2, 5, 3, 4 lo. Height 4 wala point us stage me nahi ho sakta jisme 5 ho. To uska stage point 3 ya 4 se shuru hota hai. Point 3 se pehle 2 plans hain aur point 4 se pehle 2, milkar 4 plans.

**Kyun ye example?** Ek ooncha point saari purani shuruaatein ek saath rok deta hai, to allowed starts ek suffix hain.

### Brute force

Har ant ke liye sabse neeche aur sabse oonchi height rakhte hue shuruaaton par peeche chalo. Ye karib n² / 2 = 5 · 10^9 steps hai.

### Optimal

`ways[i]` pehle i points ke plans gine. Ant i ke liye start j allowed hai jab do baatein sach hon. Pehli, j se i tak koi point `h[i]` se ooncha nahi: j aakhri strictly oonche point ke baad ho, jo ghatti heights ka stack deta hai. Doosri, j se i tak koi point `h[j]` se neeche nahi: ye theek wahi points hain jo point i push karne ke baad badhti heights ke stack par bachte hain. Us stack par `ways[j − 1]` ka running sum rakho; pop karne par uska sum bhi hat jaata hai. Allowed starts stack ki wall ke baad wali entries hain, to stack me wall ko binary search karo aur do sums ghatao. Har point dono stacks me zyada se zyada ek baar aata aur jaata hai.

## Code likho

Input padho, `countPlans` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:trek-stages-start-lowest-end-h-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: strict aur non-strict me gadbad. Barabar height na wall bane, na start hataaye.

**Block ke do siron ke do niyam aksar do stacks maangte hain, jinme se ek par sums rakhe jaate hain.**
