## Samasya

**Har jagah ko wahan tak ke asli words ki values ka mix do, jisme hisse scores se bante hain.**

```text
Input     Output
1         0.000000 1.000000
3 2 1 1   7.310586 0.731059
1 0       20.000000 0.333333
1 1
0 5
1
0
0
1
0
10
1 1 1
```

Jagah 1 scores 0 aur 1 dekhti hai, isliye doosri value, 10, ko 0.731059 hissa milta hai, aur output 7.310586 hai.

## Samasya samjho

- `real` kisi jagah ko dekhe jaane se chhupata hai; use dekhne se nahi rokta.
- Divide key ki lambai `h` se hota hai, `x` ki lambai se nahi.
- Khaali row poori zeros hai.

> **Note:** Softmax ke baad weights ko mask se multiply karna kaafi nahi: bache hue hisson ka jod 1 nahi rahega.

## Hal tak pahuncho

### Example 1: beech mein ek blank

Words A, blank, B, values 4, 100, 8. B ke scores 0, 9, 0 hain. Blank bahar hai, isliye hisse 0.5 aur 0.5 hain aur output 6 hai. Uske bade score 9 ki koi baat nahi chalti.

**Kyun ye example?** Blank ke paas sabse bada score aur sabse badi value dono hain, isliye zara si leak turant dikhti hai.

### Brute force

Saare jodon par loop. 1500 jagah aur 32 numbers ke vectors par lagbhag 70 million multiplications, plain Python mein bahut dheema.

### Optimal

Ek matrix product saare scores deta hai. Dono niyam ek table mein jodo aur jahan na likha ho wahan minus infinity rakho: `exp` use theek 0 bana deta hai. Row ka sabse bada dikhne wala score ghatao, taaki sabse bada exponent 0 ho aur kuch overflow na kare. Khaali rows ke liye shift 0 aur sum 1 rakho, phir divide karo.

## Code likho

Input padho, `look_back` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n^2 * (h + v)) hai aur extra space O(n^2) hai.

Aam galti: Chhupane se pehle sabse bada score lena. Tab ek bada chhupa hua score saare dikhne wale scores ko 0 kar deta hai, aur row 0 ko 0 se divide karti hai.

**Pehle chhupao, phir shift karo, aakhir mein divide karo, aur jis row ke paas kuch nahi uska khayal rakho.**
