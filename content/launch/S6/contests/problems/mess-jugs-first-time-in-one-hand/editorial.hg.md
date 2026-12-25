## Samasya

**Do shuruaati students ke liye wo pehla second batao jab dono jug ek hi haath me hon, ya batao ki aisa kabhi nahi hota.**

```text
Input         Output
6 4           1 3
3 3 4 5 4 4   -1
1 2           1 4
1 6           0 2
3 6
2 2
```

1 aur 2 dono 3 ko pass karte hain, to second 1 par student 3. Jodi 1 aur 6 4 aur 5 ke loop me ek kadam door rehti hai, to -1. Jodi 2 aur 2 saath hi shuru hoti hai.

## Samasya samjho

- `nxt_i` wahi ek student hai jise `i` hamesha pass karta hai.
- Dono jug ek hi second me chalte hain, to ek hi waqt par ek jagah hona zaroori hai.
- Kisi ek student par alag seconds me pahunchna nahi ginta.

> **Note:** Milne ke baad wahi insaan dono pass karta hai, to wo hamesha saath rehte hain.

## Hal tak pahuncho

### Example 1: alag length ki do tails

Maano 1, 2 ko pass karta hai, 2, 3 ko, aur 3, 3 ko. 1 aur 2 par rakhe jug ek second baad 2 aur 3 par, aur do ke baad 3 aur 3 par hote hain. To jawab second 2, student 3 hai.

**Kyun ye example?** Raaste shuru se common hain, par jug tabhi milte hain jab dheema wala pahunchta hai.

### Brute force

Jug ek-ek second pass karo. Har sawaal me n steps, kul karib 2 billion.

### Optimal

"Second t par saath hain" ka test false se true sirf ek baar hota hai. Pehli mulaqat n passes se pehle hoti hai. 1, 2, 4, se 65536 tak length ke jumps ki tables rakho. Lambe se chhote tak try karo, aur tabhi kudo jab pahunchne wale dono students alag hon. Ab tum aakhri alag second par ho. Ek aur pass unhe mila de to wahi jawab, warna wo kabhi nahi milte.

## Code likho

Input padho, `firstMeeting` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:mess-jugs-first-time-in-one-ha-run]]

Time complexity O((n + q) log n) hai aur extra space O(n log n) hai.

Aam galti: second ki parwah kiye bina common student dhoondhna.

**Jo property ek baar aa kar kabhi nahi jaati, use binary lifting se dhoonda ja sakta hai.**
