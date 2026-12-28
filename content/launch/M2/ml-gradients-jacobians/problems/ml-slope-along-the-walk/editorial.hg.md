## Samasya

**Har point aur walk ke liye walk ki ek unit doori par chadhai nikalo, aur wahan kisi bhi disha ki sabse badi aisi chadhai bhi.**

```text
Input   Output
1       5.200000 6.324555
3 2     5.200000 6.324555
6 2     0.000000 6.324555
6 2
6 2
3 4
30 40
-1 3
```

Walks (3, 4) aur (30, 40) lambai 5 aur 50 par 26 aur 260 chadhti hain, isliye dono ka jawab 5.2 hai.

## Samasya samjho

- Walk ki sirf disha se farq padta hai, lambai se nahi.
- Negative slope ka matlab hai ki walk utaar se shuru hoti hai.
- Steepest slope kabhi negative nahi hota aur walk ke slope se kabhi chhota nahi hota.

> **Note:** Model ki training yahi baat sign palat kar use karti hai: loss sabse tezi se gradient ki ulti disha mein girta hai.

## Hal tak pahuncho

### Example 1: talaab ke paas ka raasta

Gradient (1, −2), walk (−3, 4). Chadhai 1·(−3) + (−2)·4 = −11 hai aur lambai 5, isliye slope −2.2 hai. Steepest slope √5 hai, lagbhag 2.236, isliye ye walk neeche jaane ka lagbhag sabse tez raasta hai.

**Kyun ye example?** Isme utaar wali walk hai aur lambai haath se jaanchna aasan hai.

### Brute force

Rows aur axes par loop chalao, products aur squares jodte jao. Kaam utna hi hai, par Python 40,000 chhote sums ek ek karke karta hai.

### Optimal

Chhote kadam ki chadhai har axis ke slope guna kadam ka sum hai, yaani dot product. Dono tables ko guna karo aur har row mein jodo, phir har walk ki lambai se divide karo. Jin rows ki lambai 0 hai unhe chhod do aur wahan 0 rehne do. Length 1 ki disha ke saath dot product tab sabse bada hota hai jab wo gradient ki taraf ho, aur tab uski value gradient ki length hoti hai.

## Code likho

Input padho, `walk_slopes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n * d) hai aur extra space O(n) hai.

Aam galti: Walk ko jaisa hai waisa hi use kar lena. Tab jawab walk ke saath badhta hai, aur ek hi taraf jaane wale do logon ko alag slope milta hai.

**Disha ko ek unit lamba banao, phir dot product lo.**
