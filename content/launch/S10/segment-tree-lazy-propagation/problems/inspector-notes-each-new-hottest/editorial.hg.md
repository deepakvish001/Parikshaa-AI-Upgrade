## Samasya

**Range additions ke baad batao ki walk me kitne transformers apne se pehle sab se zyada garam hain.**

```text
Input       Output
5 5         3
3 1 4 4 6   3
2 1 5       1
1 2 3 5
2 1 5
1 1 1 10
2 1 5
```

Teen walks ka jawab 3, 3 aur 1 hai. Aakhri me pehla transformer itna garam hai ki baad wala koi aage nahi nikalta.

## Samasya samjho

- Sirf strictly zyada garam gina jaata hai.
- Har walk bina kuch dekhe shuru hoti hai, to pehla transformer hamesha likha jaata hai.
- Poore block me jodne se block ke andar ka kram nahi badalta.

> **Note:** Block ki ginti usse pehle aayi value par depend karti hai, to wo ek tay number nahi ho sakti.

## Hal tak pahuncho

### Example 1: chaar ka block

2, 5, 3, 8 lo. Bar 4 ho to left aadha 2, 5 bar ke paar jaata hai, to usme gino (sirf 5) aur right aadhe ne 5 ke baad jo diya wo jodo, yaani 8: kul do. Bar 6 ho to left aadha kabhi paar nahi jaata, to sirf right aadha: 8, ek.

**Kyun ye example?** Isse "kitne T se aage hain" ke dono raaste dikhte hain.

### Brute force

Har sawaal par range par chalo. 30000 transformers aur 30000 events me ye karib 900 million steps hai.

### Optimal

Har node apna maximum aur `right` rakhta hai: right child ke records left maximum ke baad. Node me `T` se upar ke records ginne ke liye: maximum `T` se upar nahi to zero. Left maximum `T` se upar nahi to right me jao. Warna left child me gino aur `right` jodo. Ye O(log n) hai. Node ke hisse par badlaav ho to `right` aisi ek call se dobara nikalta hai. Walk poore blocks ko kram me dekhti hai aur ab tak ka sabse garam saath le jaati hai.

## Code likho

Input padho, `notedCounts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:inspector-notes-each-new-hotte-run]]

Time complexity O((n + q) log² n) hai aur extra space O(n) hai.

Aam galti: poore block ke records rakhna aur dono aadhon ko jod dena. Right aadhe ke records ko left maximum se aage nikalna zaroori hai.

**Agar node ka jawab pehle aayi cheez par ho, to use "diye hue bar ke liye" ek hi child me jaakar jawab dene do.**
