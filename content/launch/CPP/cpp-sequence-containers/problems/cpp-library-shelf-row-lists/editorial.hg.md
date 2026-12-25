## Samasya

**Kai rows ki books kaise rakhein jab har row ki apni lambai ho, aur ek poori row doosri par kaise le jaayein?**

```text
Input    Output
2 6      60
1 1 50   -1
1 1 60   0
1 2 70   3 70 50 60
4 1 2
3 2 3
3 1 1
```

Books 50 aur 60 shelf 1 par hain aur 70 shelf 2 par. Shift 50 aur 60 ko 70 ke baad rakhta hai. Shelf 2 ki jagah 3 par ab 60 hai, aur shelf 1 ki jagah 1 hai hi nahi, to jawab `-1`.

## Samasya samjho

- Shelves ka number `1` se hai, par bahar wala vector index `0` se shuru hota hai.
- Shelf ki jagah bhi `1` se gini jaati hai.
- Ant mein har shelf pehle apna size print karti hai, to khali shelf `0` print karti hai.

> **Note:** usi shelf par shift karne se kuch nahi badalna chahiye.

## Hal tak pahuncho

### Example 1: do books ka shift

Shelf 1 par books 4 aur 8, shelf 2 par book 5. Shelf 2 ko 1 par shift karne se 5, 8 ke baad judta hai: 4, 8, 5, aur shelf 2 khali. Shelf 1 ki aakhri book hatane se 5 jaata hai aur 4, 8 bachte hain.

**Kyun ye example?** isse dikhta hai ki moved row apna order rakhti hai aur right end par jaati hai.

### Brute force

Ek lambi list mein (shelf, code) pairs rakho. Har request ek shelf ki books dhoondhne ke liye poori list chalti hai. Sahi aur simple hai, par har request ka kharcha saari books jitna hai.

### Optimal

`n` khali rows wala `vector<vector<int>>` banao. Har row alag vector hai. `push_back` aur `pop_back` right end par kaam karte hain, aur `size` batata hai ki jagah hai ya nahi. Shift ke liye dono rows ke references lo, target ke end par poora source `insert` karo aur source ko `clear` karo. `a == b` ho to turant return karo: vector ke apne elements usi mein insert karna allowed nahi, aur clear karne se books kho jaatin.

## Code likho

Input padho, `shiftShelf` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * L) hai aur extra space O(n + q) hai.

Aam galti: size check kiye bina `row[c - 1]` padhna, ya khali row ko pop karna. Dono undefined behaviour hain.

**Vector of vectors ek table hai jiski har row alag lambai ki ho sakti hai.**
