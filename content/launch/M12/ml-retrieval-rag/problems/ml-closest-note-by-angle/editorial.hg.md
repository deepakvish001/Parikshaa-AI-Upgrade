## Samasya

**Har sawaal ke liye wo `k` notes batao jinke vectors sabse zyada usi disha mein hain.**

```text
Input     Output
1         2 0.983870 1 0.948683
4 2 2 2   3 0.000000 2 -0.600000
9 0
1 1
3 4
0 0
1 2
-1 0
```

Note (9, 0) ke numbers sabse bade hain, par wo (1, 2) se alag disha mein hai. Note (3, 4) lagbhag usi disha mein hai aur 0.983870 se jeetta hai.

## Samasya samjho

- Closeness -1 aur 1 ke beech hoti hai; 1 matlab wahi disha, -1 matlab ulti.
- Vector ko 5 se guna karne par kuch nahi badalta.
- Zeros wale vector ko 0 milta hai, jo har negative value se bada hai.

> **Note:** Compare se pehle round karne ki wajah hai. (2, 4) aur (1, 2) ek hi disha mein hain, par computer aakhri digit mein alag values nikaal sakta hai.

## Hal tak pahuncho

### Example 1: ek sawaal aur do notes

Sawaal (3, 4) hai, lambai 5. Note 0 (8, 0) hai: products ka sum 24 hai, lambaiyon se 5 · 8 = 40, isliye 0.6. Note 1 (0, 2) hai: 8 ko 5 · 2 = 10 se divide karne par 0.8. Note 1 pehle aata hai.

**Kyun ye example?** Sirf products ke sum se note 0 jeet jaata, 24 banaam 8, bas isliye ki wo lamba hai.

### Brute force

Sawaalon, notes aur numbers par loop chalao. 300 sawaal, 3000 notes aur 32 numbers par ye lagbhag 29 million chhote kadam hain, seedhe Python mein bahut dheema.

### Optimal

Ek matrix product, sawaal guna notes ki palti hui table, saare sums ek saath deta hai. Sawaalon ki lambai ka column guna notes ki lambai ki row usi shape ki table deta hai. Uske zeros ko 1 se badlo, divide karo, round karo, aur har row mein negative values ko stable sort se lagao, taaki barabar notes apna kram rakhen.

## Code likho

Input padho, `notes_same_way` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q · n · (d + log n)) hai aur extra space O(q · n) hai.

Aam galti: Khaali note ke liye zero se divide karna. Result not-a-number hota hai aur kram mein galat jagah pahunchta hai.

**Disha compare karo, size nahi.**
