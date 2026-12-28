## Samasya

**Har sawaal ke liye sabse achhe score wale k tutor chuno aur unke jawab aise weights se milao jinka jod 1 ho.**

```text
Input         Output
1             0 2 3.000000
2 2 3 1 2     1 2 4.924234
1.0 0.0
0.0 2.0
2.0 0.0 2.0
0.0 1.0 0.5
1
0
0
3
5
1
```

Sawaal 0 tutor 0 aur 2 ko ek hi score 2 deta hai, isliye dono ka weight 0.5 hai aur jawab 1 aur 5 milkar 3 bante hain.

## Samasya samjho

- `X @ R` mein har sawaal ki ek row aur har tutor ka ek column hai.
- Softmax sirf chune hue scores dekhta hai. Baaki poori tarah bahar rehte hain.
- Chune hue tutors ka kram output ka hissa hai, isliye tie ka niyam zaroori hai.

> **Note:** Asli models isi tarah bade hokar bhi saste rehte hain: 32 tutor aur k = 2 ho to har token par sirf 2 tables kaam karti hain.

## Hal tak pahuncho

### Example 1: ek sawaal, teen tutor

Scores 3, 2 aur 1 hain, aur k 2 hai. Tutor 0 aur 1 chune gaye. 3 ghatao: exponents 0 aur -1 hain, exp se 1 aur 0.367879 milte hain, aur weights 0.731059 aur 0.268941 hain. Tutors ka jawab 10 aur 20 ho to result 12.689414 hai.

**Kyun ye example?** Teeno par softmax lagate to weights 0.665241 aur 0.244728 hote. Unka jod 0.909969 hai, aur jawab ghat kar 11.546979 ho jaata.

### Brute force

Ek ek sawaal lo, k baar sabse achha bacha hua tutor dhoondho, aur jawab number by number jodo. 8,000 sawaal, 32 tutor aur 8 features par ye Python ke laakhon dheeme steps hain.

### Optimal

Ek product se saare scores nikaalo. Minus lage scores ko stable sort karo aur pehle k columns rakho: barabar scores apne number ke kram mein rehte hain. Chune hue scores uthao, har row mein pehla score ghatao, exp lo aur row ke jod se divide karo. Phir har sawaal ko sirf uski chuni hui tables se milao aur weighted jawab jodo.

## Code likho

Input padho, `ask_tutors` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n E (d + log E) + n k d m) hai aur extra space O(n (E + k d m)) hai.

Aam galti: Badhte sort ko ulta padhna. Usme bhi sabse bada score pehle aata hai, par barabar scores ka kram ulat jaata hai.

**Pehle chuno, phir weight sirf chune huon mein baanto.**
