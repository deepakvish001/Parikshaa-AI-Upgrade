## Samasya

**Har chakkar limit ke liye batao ki saari boriyan le jaane ko kam se kam kitne thele chahiye, ya -1.**

```text
Input   Output
3 3 2   3 2
5 7 6
1 2 3
1 2
```

1 chakkar me teen 4 kg wali boriyon ko teen alag thele chahiye. 2 chakkar me do sabse bade thele chaar chakkar dete hain, jo kaafi hai.

## Samasya samjho

- `cnt[j]`, `2^j` kg wali boriyon ki ginti hai.
- Kiraye wala thela limit se kam chakkar bhi laga sakta hai.
- Har plan alag hai: saari boriyan dobara padi hain.

> **Note:** Bada thela wo sab kar sakta hai jo chhota karta hai, isliye hamesha sabse bade lo.

## Hal tak pahuncho

### Example 1: do thele aur paanch boriyan

6 aur 5 kg ke thele, 1, 1, 2, 4 aur 4 kg ki boriyan, aur 1 chakkar lo. 4 kg ki jagah 1 + 1 = 2 hai aur zaroorat 2. 2 kg ki jagah 3 + 2 = 5 hai, aur 2 kg ya badi boriyon ki 2 kg units me zaroorat 5. 1 kg ki jagah 11 hai aur zaroorat 12. To ek kilo se fail.

**Kyun ye example?** Isse dikhta hai ki badi sizes fit ho sakti hain par kul wazan nahi.

### Brute force

Thelon ka har group try karo aur boriyan ek-ek karke rakho. Ye exponential hai, aur lakhon boriyan ek-ek karke rakhna bhi bahut slow hai.

### Optimal

Sabse badi boriyan pehle, kisi bhi jagah wale chakkar me daalo. Har size badi sizes ko divide karti hai, isliye kaunsa chakkar lo, farak nahi padta. To saari boriyan tab fit hain jab har `j` ke liye `2^j` kg ya badi boriyan, `2^j` units me, jagahon se zyada na hon: saare chakkaron par `floor(cap / 2^j)` ka sum. `R` chakkar me ek chakkar ko demand bata `R`, upar round karke, chahiye. Thele bade se chhote sort karo, har `j` ke prefix sums rakho, har zaroorat ko binary search karo, aur sabse bada count lo.

## Code likho

Input padho, `fewestCarts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:sack-sizes-fewest-handcarts-run]]

Time complexity O(n·k + q·k·log n) hai aur extra space O(n·k) hai.

Aam galti: sirf kul wazan ko kul capacity se compare karna.

**Jab sizes ek doosre ko divide karti hain, to har size ki jagah gino; packing search ki zaroorat nahi.**
