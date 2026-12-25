## Samasya

**Sota hua nai aur chhoti bench wale students ek doosre ko kaam kaise dein ki har student apni haircut ke baad hi jaaye?**

```text
Input   Output
3 6     chair 4
C 4     chair 4
C 9     chair 9 done 4
D       chair 9
C 2     chair 2 done 9
D       chair - done 2
D       served 3
```

Sample 1 mein student 4 chair par hai aur 9 bench par wait karta hai. Pehla `D` sirf 4 ko chhodta hai aur 9 chair par aata hai. Phir student 2, 9 ke peeche wait karta hai aur sabse aakhir mein cut hota hai.

## Samasya samjho

- Chair bench se alag hai, isliye shop mein `k + 1` students ho sakte hain.
- `visit` bina wait ke `false` lautata hai, aur `true` sirf us id ke `done()` ke baad.

> **Note:** "Sabse der se wait karne wala pehle" matlab queue, stack nahi.

## Hal tak pahuncho

### Example 1: bench ki ek seat, teen students

Student 7 aata hai, baithta hai aur nai use le leta hai. Student 8 bench par baithta hai. Student 9 ko bench par ek insaan dikhta hai, jo `k` ke barabar hai, to wo chala jaata hai. `done()` 7 ko finished set mein daalta hai; 7 jaagta hai, apna id paata hai aur `true` lautata hai, jabki 8 jaagta hai, apna id nahi paata aur phir so jaata hai.

**Kyun ye example?** Har sone wala jagta hai, par aage wahi badhta hai jiski baari hai.

### Brute force

Students khaali loop mein flag check karte rahein. Jawab sahi aata hai, par har wait karne wala ek processor core jalata hai.

### Optimal

Ek monitor use karo. Bench ids ki queue hai, chair mein ek id hai, aur ek set khatam hue ids rakhta hai. `visit` queue mein `k` ids hon to mana karta hai, warna queue mein judta hai, nai ko jagata hai aur apne id ke khatam hone tak loop karta hai. `call` tab tak loop karta hai jab queue khaali ho aur shop khuli ho. `done` chair wala id set mein daalta hai aur sabko jagata hai. `close` flag lagata hai aur nai ko jagata hai, jo pehle queue khaali karta hai.

## Code likho

Ek `BarberShop` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(k) hai.

Aam galti: `notify()` se ek thread jagana aur ummeed karna ki wahi sahi student hoga. Koi aur jaag kar phir so sakta hai aur sahi wala kabhi na jaage.

**Har wait karne wale ko aisi condition chahiye jo sirf uske apne event se sach ho.**
