## Samasya

**Tirchhe mount aur kai mod ko ek rotation mein jodo, use points par lagao, aur ek quaternion mein likho.**

```text
Input     Output
1         0.00000000 0.00000000 1.00000000
2 1       0.50000000 0.50000000 -0.50000000 0.50000000
1 0 0 1
1 1 0 0
1 0 0
0 1 0
0 0 1
1 0 0
```

Point (1, 0, 0) pehle (0, 1, 0) par aur phir (0, 0, 1) par jaata hai. Akela quaternion (0.5, 0.5, -0.5, 0.5) hai.

## Samasya samjho

- Quaternion ki length 0.1 se 20 tak kuch bhi ho sakti hai; sirf uski direction ka matlab hai.
- Mount pehle kaam karta hai, aur baad ke mod left se multiply hote hain.
- Koi mod na ho to jawab mount ka apna quaternion hai.

> **Note:** Quaternion aur uska negative ek hi mod dete hain, isliye ek jawab ke liye sign ka rule chahiye.

## Hal tak pahuncho

### Example 1: up axis ke around aadha chakkar

Matrix ka diagonal -1, -1, 1 hai. Squares hain 4w² = 1 - 1 - 1 + 1 = 0, 4x² = 0, 4y² = 0 aur 4z² = 1 + 1 + 1 + 1 = 4. Sabse bada z = 1 hai. Baaki products 0 hain, isliye quaternion (0, 0, 0, 1) hai.

**Kyun ye example?** Yahan w 0 hai, aur w se divide karne wala mashhoor formula toot jaata hai.

### Brute force

Har point ko har quaternion se ghumane mein k guna n steps lagte hain. 2000 mod aur 8000 points par ye 16 million cross products hain, plain Python mein dheema.

### Optimal

Har mod ko matrix mein likho: uske columns ghoome hue unit vectors hain. Unhe multiply karo, sabse naya left mein, aur ek hi result saare points par lagao. Wapas aane ke liye diagonal se chaar squares banao. Unka sum 4 hai, isliye ek kam se kam 1 hai. Uski products wali row ko uske root ke dugne se divide karo, phir sign ka rule lagao.

## Code likho

Input padho, `drone_after_turns` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k + n) hai aur extra space O(n) hai.

Aam galti: Hamesha w se divide karna. Random mod par chal jaata hai aur aadhe chakkar ke paas kachra deta hai.

**Pehle chaar numbers mein sabse bada chuno, phir usse divide karo.**
