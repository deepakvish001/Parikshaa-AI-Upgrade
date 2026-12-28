## Samasya

**Table ki har row ko, ya har column ko, uske apne knob se guna karo, knobs ki badi table banaye bina.**

```text
Input            Output
1                10.000000 20.000000 30.000000
2 3 L            2.000000 2.500000 3.000000
1.00 2.00 3.00
4.00 5.00 6.00
10.00 0.50
```

Side L par row 1 ko knob 10 aur row 2 ko knob 0.5 milta hai, isliye row 1 hai 10 20 30 aur row 2 hai 2 2.5 3.

## Samasya samjho

- Side L ko `m` knobs chahiye aur side R ko `n` knobs.
- 1 wala knob kuch nahi badalta aur 0 wala knob apni row ya column ko chup kar deta hai.
- Agar har knob 1 ho to diagonal table identity hai aur jawab purani table hi hai.

> **Note:** Data table ke har feature ko scale karna isi tarah hota hai. Features columns hain, isliye scales right side par khade hote hain.

## Hal tak pahuncho

### Example 1: chhota stage

Table ki pehli row 1 2 hai aur doosri 3 4. Knobs 5 aur 10 hain. Side L par rows 5 10 aur 30 40 banti hain. Side R par columns guna hote hain aur rows 5 20 aur 15 40 banti hain.

**Kyun ye example?** Table square hai, isliye dono sides ho sakti hain, aur dikhta hai ki jawab alag alag aate hain.

### Brute force

Har cell par jao aur uski row ya column se knob chuno. Slow Python mein `m` guna `n` steps lagte hain.

### Optimal

NumPy shapes ko right end se milaata hai. `n` length ki list columns se milti hai, isliye `mix * knobs` side R hai. Side L ke liye knobs ko shape `(m, 1)` do; tab har knob apni poori row par lagta hai. Koi badi table nahi banti aur kuch bhi 0 se guna nahi hota.

## Code likho

Input padho, `turn_knobs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m n) hai aur extra space O(m n) hai.

Aam galti: List ki length dekhkar faisla karna. Square table mein dono lengths barabar hain, isliye sirf `side` bata sakta hai. `np.diag` se badi diagonal table banana kaagaz par sahi hai, par memory khatam ho jaati hai.

**Left wale knobs rows ko guna karte hain, right wale columns ko, aur knobs ki list hi kaafi hai.**
