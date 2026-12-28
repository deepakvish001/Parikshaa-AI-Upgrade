## Samasya

**Attention ka ek step theek karo taaki koi jagah padding word se kuch na le.**

```text
Input   Output
1       10.00000000
2 2 1   10.00000000
1 2     30.00000000
0 0     30.00000000
0 0
10
90
0 0
0 0
20
40
```

Ek hi asli word ho to saara weight usi par jaana chahiye, isliye dono jagah uski value 10 deti hain.

## Samasya samjho

- Score table ki rows dekhti hain, columns ko dekha jaata hai.
- Padding wali jagah ko bhi jawab milta hai, asli words ka mix.
- Weights ki har row ka jod 1 hota hai.

> **Note:** Padding na ho to mask kuch nahi karta, isliye barabar lambai wale tests ye galti kabhi nahi dikhate.

## Hal tak pahuncho

### Example 1: teen seats, ek khaali

Saare scores 0, values 3, 9 aur 300, do asli words. Har jagah ko (3 + 9) / 2 = 6 dena chahiye. Mila hua program har jagah (3 + 9 + 300) / 3 = 104 deta hai: row 1 aur 2 abhi bhi 300 dekhti hain, aur row 3, jo poori chhupi hai, barabar bant jaati hai.

**Kyun ye example?** Barabar scores mein galat hissa turant dikh jaata hai.

### Brute force

Har jagah ke liye sirf asli words ke scores lo, us chhoti list ka softmax banao aur milao. Ye apne roop se hi sahi hai, par Python mein dheema.

### Optimal

Mile hue mask ko nayi axis ant mein mili thi, isliye wo dekhne wale word se milta hai aur rows mitata hai. Jis row mein sab chhupa ho wo barabar bant jaati hai, aur baaki rows waisi hi rehti hain. Nayi axis ko beech mein rakho. Tab mask dekhe gaye word se milta hai aur saare dekhne walon par phailta hai. Chhupe scores ko minus infinity karo, row ka maximum ghatao aur softmax lo.

## Code likho

Input padho, `attend` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(B · T^2 · D) hai aur extra space O(B · T^2) hai.

Aam galti: Softmax ke baad weights ko 0 karna. Tab row ka jod 1 se kam ho jaata hai aur jawab sikud jaata hai.

**Mask ki har axis ke liye bolo ki wo scores ki kaunsi axis ki hai.**
