## Samasya

**Har batch ke baad tower rakho aur uske pallets ki ginti print karo.**

```text
Input   Output
3       2 1 2
1 3
1 1
2 3
```

Batch 1 levels 2 aur 1 chhodta hai. Batch 2 ka level 1 pallet level 3 tak chain banata hai. Batch 3 ke baad levels 4 aur 2 bachte hain.

## Samasya samjho

- Pallets ek ek karke aate hain, to purana top naye batch ke pehle pallet se bandh sakta hai.
- Har batch ke baad sirf height print hoti hai.

> **Note:** Tower me do barabar pallets kabhi saath saath nahi bachte.

## Hal tak pahuncho

### Example 1: ek purane pallet par chhe chhote pallets

Tower me level 2 ka ek pallet hai. Level 1 ke chhe pallets aate hain. Jodiyon me wo teen level 2 pallets banate hain. Pehla purane ke saath bandh kar level 3 banta hai. Baaki do ek level 3 pallet banate hain, jo bandh kar level 4 ho jaata hai. Tower me level 4 ka ek pallet hai.

**Kyun ye example?** Isse dikhta hai ki batch ki jodiyan ek level upar ka batch ban jaati hain.

### Brute force

Har pallet ko alag rakho. Count 10^9 tak aur 60000 batches ke saath ye bahut slow hai.

### Optimal

Levels ka stack rakho. Level x aur size c wale batch ke liye: agar top x hai to ek pallet rakho, chain hone do, aur c se 1 ghatao. Ab top x nahi hai, to baaki aapas me jodi banate hain. Agar c odd hai to level x ka ek pallet aakhir me bachta hai; use yaad rakho. c ko c / 2 aur x ko x + 1 karo, aur dohrao. Ant me yaad rakhe pallets wapas rakho, sabse uncha level pehle. Har batch karib 30 round leta hai aur zyada se zyada karib 30 pallets jodta hai.

## Code likho

Input padho, `towerHeights` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:crane-strapping-equal-pallet-s-run]]

Time complexity O(n · 30) hai aur extra space O(n · 30) hai.

Aam galti: bhool jaana ki purana top batch ke pehle pallet se bandh sakta hai.

**Bahut saare barabar items ek level upar aadhe items jaise hote hain.**
