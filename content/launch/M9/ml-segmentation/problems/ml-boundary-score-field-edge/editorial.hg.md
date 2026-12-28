## Samasya

**Kai tolerances ke liye pata karo ki har kinare ka kitna hissa doosre kinare ke paas hai, aur dono hisson ko ek score mein jodo.**

```text
Input   Output
2       1.000000 1.000000 1.000000
4 5 2   0.500000 0.500000 0.500000
1 0     0.000000 0.000000 0.000000
00000
01110
01110
01110
00000
00111
00111
00111
2 3 1
2
110
110
000
000
```

Khet ko ek column khiskane par 8 mein se 4 edge pixels apni jagah rehte hain, isliye tolerance 0 par aadha milta hai; tolerance 1 poora khiskaav maaf kar deta hai.

## Samasya samjho

- Edge pixel wo 1 hai jiski chaar sides mein se kisi par 0 ya picture ka bahar ho.
- Precision guess ke kinare ke baare mein poochti hai, recall asli ke baare mein; dono ke liye alag khoj chahiye.
- Tolerance ke barabar doori paas gini jaati hai.

> **Note:** Akela dhabba sirf precision ghatata hai. Khet ka chhoota hissa sirf recall ghatata hai. Akela ek number chhupa leta hai ki kya hua.

## Hal tak pahuncho

### Example 1: deewar ke paas khamba

Doosre kinare ke pixels column 0, row 0 aur column 3, row 4 mein hain. Hamara pixel row 4, column 1 par hai. Column 0: 4 rows aur 1 column door, 16 + 1 = 17. Column 3: 0 rows aur 2 columns door, 0 + 4 = 4. Sabse chhota 4 hai, isliye doori 2 hai.

**Kyun ye example?** Paas wale column ka pixel asal mein zyada door hai, isliye edge wale pehle column par ruk jaana galat hota.

### Brute force

Saare jode milao. 250,000 pixels ke shor wale mask mein 100,000 se zyada edge pixels hain, yaani 10 billion se zyada jode, ek baar precision aur ek baar recall ke liye.

### Optimal

Har pixel ke liye neeche ki aur upar ki sweep uske column ke sabse paas wale edge pixel ki row doori deti hai. Kul milakar sabse paas wala kisi ek column mein hai, isliye har column aazmao: column step ka square plus row doori ka square. Sabse chhota sum hi sahi squared doori hai. Inhe sort karo aur binary search se gino ki kitne squared tolerance se zyada nahi hain.

## Code likho

Input padho, `edge_scores` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(H * W + (|T| + |G|) * W + Q log(H * W)) hai, sab tez array steps mein, aur extra space O(H * W + W * W) hai.

Aam galti: Kinare ko square window se badhana. Isse kone wale pixels bhi mil jaate hain, jabki wo 1.4 guna door hain.

**Doori ek baar nikalo, phir har tolerance bas ek ginti hai.**
