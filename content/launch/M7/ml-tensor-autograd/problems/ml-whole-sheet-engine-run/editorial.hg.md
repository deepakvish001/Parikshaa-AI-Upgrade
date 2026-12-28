## Samasya

**Gyarah ops ko unke push do, taaki tape par ek baar wapas chalne se har leaf ka slope bhar jaaye.**

```text
Input            Output
1                27.000000
5                9.000000 9.000000
leaf 2 2 1 1 2   3.000000 3.000000
leaf 1 2 3 4
mul 0 1
add 2 0
sum 3 all 0
```

Line 0 product mein bhi lagti hai aur line 3 ke jod mein bhi. Dono raaste 7 aur 2 laate hain, aur wo judkar 9 hote hain.

## Samasya samjho

- `extra` mein wo hai jo op ko sheets ke alawa chahiye: axis, shape ya rows.
- Jo sheet ek step mein do baar aati hai use dono slopes milte hain.
- Aakhri sheet array ho sakti hai; tab har number slope 1 se shuru hota hai.

> **Note:** Chalne ka kram diya hua hai, aur wo zaroori hai: sheet tabhi push kar sakti hai jab uske saare bachche push kar chuke hon.

## Hal tak pahuncho

### Example 1: ek weight, batch ki do entries

Batch mein rows 1, 2 aur 3, 1 hain, aur weight column 2, 5 hai. Products 12 aur 11 hain, unka sum 23. Wapsi mein pehli entry weight ko 1, 2 deti hai aur doosri 3, 1. Batch par shrink karke 4, 3 milta hai. Batch ki har row ko 2, 5 milta hai.

**Kyun ye example?** Weight ka koi batch axis nahi, isliye uska slope ek axis zyada lekar aata hai.

### Brute force

Ek baar mein ek leaf number ke liye value aur rate aage bhejo. Isme push nahi chahiye, par har leaf number ke liye tape ek baar chalta hai; 55,000 numbers ke saath ye namumkin hai.

### Optimal

Har op ka ek push. `add`, `mul` aur `matmul` ke liye khinche hue shape ka slope likho aur use `shrink` karo. `sum` aur `max` ke liye slope ko rakhe hue axes wale roop mein reshape karo aur broadcast hone do, `max` ke liye jeetne walon ke hisse se guna karke. `reshape` purane shape par lautta hai, `turn` ulta kram leta hai, axes ka `argsort`. `pick` rows par bina buffer ke jodta hai, aur `glue` jod ki jagahon par kaatta hai.

## Code likho

Input padho, `do_step` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(work of the way out) hai aur extra space O(numbers of the tape) hai.

Aam galti: Batch wale array par `.T` lagana. Wo saare axes ulat deta hai, sirf aakhri do nahi.

**Kai chhote push, har ek shape mein sahi aur har ek jodne wala, milkar poora engine banate hain.**
