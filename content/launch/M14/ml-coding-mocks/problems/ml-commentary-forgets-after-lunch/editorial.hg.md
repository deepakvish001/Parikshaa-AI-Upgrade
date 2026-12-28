## Samasya

**`W` jagahon ke ring wale attention loop ko theek karo jo ring bharte hi galat ho jaata hai.**

```text
Input       Output
1           10.000000
4 1 1 1 2   12.689414
1           22.689414
2           32.689414
3
4
0
0
10
0 1
```

Memory mein do jagahein hain. Word 2 phir se jagah 0 mein jaata hai, aur toota program tab sirf wahi jagah dekhta hai: wo 22.689414 ki jagah 30 print karta hai.

## Samasya samjho

- `W` = 1 ho to har word sirf khud ko dekhta hai.
- `fade` time ke steps ke saath chalta hai, jagah ke saath nahi.
- Word `W - 1` tak jagah aur time ek hi hain, isliye pehle outputs sahi the.

> **Note:** Aisi galti dhoondhne ke liye sab kuch rakhne wala dheema program saath mein chalao aur pehla word print karo jahan dono alag hain. Wo number `W` hai, aur yahi lap ki taraf ishaara karta hai.

## Hal tak pahuncho

### Example 1: teen jagahon ka ring, word 4 par

Jagahon mein words 3, 4 aur 2 hain. Toota program sirf jagah 0 aur 1 dekhta hai aur word 2 ko kabhi nahi. Teeno ke saath, steps peeche 1, 0 aur 2 hain. List 2, 1, 0 word 3 ko sabse purana bata deti.

**Kyun ye example?** Word 4 lap ke beech mein hai, jahan dono galtiyan dikhti hain.

### Brute force

Poore din ki keys aur values rakho aur aakhri `W` kaat lo. Sahi hai, par memory din bhar badhti hai.

### Optimal

Word `t` par ring mein `min(t + 1, W)` words hain. Jagah `p` ka word `(t - p) mod W` steps pehle likha gaya, aur yahi number uska fade chunta hai. Sums ke andar order se farq nahi padta, isliye kuch hilane ki zaroorat nahi.

## Code likho

Input padho, `write_live` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n * W * (m + r)) hai aur extra space O(W * (m + r)) hai.

Aam galti: Ek galti theek karna, outputs phir bhi galat dekhna, aur us sudhaar ko wapas le lena.

**Ring mein jagah batati hai ki word kahan hai, ye kabhi nahi ki wo kab aaya.**
