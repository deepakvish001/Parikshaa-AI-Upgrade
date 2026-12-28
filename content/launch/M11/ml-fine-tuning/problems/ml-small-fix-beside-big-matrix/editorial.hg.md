## Samasya

**Frozen matrix ke bagal mein patle trained sudhaar wali layer chalao, sudhaar ko usme milao, aur batao wo kitna bada hai aur uski rank kya hai.**

```text
Input            Output
1                5 1
2 3 1 1 2        9.000000000 18.000000000
1.00 0.00 0.00   3.000000000 0.000000000 2.000000000
0.00 1.00 0.00   4.000000000 1.000000000 4.000000000
1 0 1
1
2
1.00 2.00 3.00
```

W x (1, 2) hai. A input ko ek number 4 mein badalta hai, aur B factor 2 ke saath use (8, 16) mein failata hai. Milakar (9, 18), aur merged matrix bhi yahi deti hai.

## Samasya samjho

- Inputs `X` ki rows hain, jabki formula column ki baat karta hai.
- Factor `alpha / r` hai, isliye sirf `r` badalne se taakat nahi badalti.
- Rank product ki hai, `A` ya `B` ki nahi.

> **Note:** 4096 by 4096 ki layer aur `r` 8 ke liye sudhaar mein 16.8 million ki jagah 65,536 numbers hain.

## Hal tak pahuncho

### Example 1: sudhaar jo kuch nahi karta

Maan lo A ki rows (0, 0) aur (1, 2) hain, aur B ki ek hi row (1, 0). B sirf A ki pehli row leta hai, jo zero hai. Dono ki rank 1 hai, par product (0, 0) hai jiski rank 0 hai.

**Kyun ye example?** Isse dikhta hai ki dono mein se chhoti rank bhi zyada ho sakti hai.

### Brute force

Merged matrix ek ek number karke banao, har input par lagao, aur fractions ke saath elimination se rank nikaalo. Ye exact hai par plain Python mein dheema.

### Optimal

Rows ke liye formula palat do: `X` guna transposed `W`, plus factor guna `X`, transposed `A`, transposed `B`, left se right. Is kram mein sudhaar ke liye badi matrix banti hi nahi. Merged matrix ke liye scaled product ko `W` mein ek baar jodo. Product mein whole numbers hain, isliye uski rank singular values se bharose ke saath milti hai.

## Code likho

Input padho, `small_fix` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n · out · in + out · in · min(out, in)) hai aur extra space O(out · in) hai.

Aam galti: Rank ka jawab `r` de dena. `r` sirf upar ki seema hai, aur training kam directions bhi use kar sakti hai.

**Sudhaar `r` size ke patle beech se guzarta hai, isliye train karna sasta hai aur use wapas ek matrix mein mila sakte hain.**
