## Samasya

**Har tutor ko barabar thodi seats do, ichchhaon ko rank dar rank bithao, aur sirf baithe huon ke jawab milao.**

```text
Input         Output
1             1 2 1 0
3 1 3 2 50    1 1
1.00          3.958356
2.00          0.000000
3.00          2.420473
2.0 1.0 0.0
2.0 1.0 0.0
2.0 0.0 1.0
1.00
2.00
3.00
0.00
10.00
0.00
```

Har tutor ki ek seat. Sawaal 1 tutor 0 par doosra hai aur tutor 1 par bhi doosra, isliye use kuch nahi milta aur jawab 0 hai.

## Samasya samjho

- Kram pehle rank ka hai, phir sawaal ka.
- Drop hui ichchha ka weight chala jaata hai; baaki jawab badhta nahi.
- Asli layer baad mein sawaal ko waise hi wapas jodti hai, isliye bina seat wala sawaal jaisa tha waisa aage jaata hai.

> **Note:** Limit isliye hai ki har machine ko fixed size ki tables chahiye. Seats kam hon to jawab khote hain, zyada hon to khaali rows par memory bekaar jaati hai.

## Hal tak pahuncho

### Example 1: teen sawaal, do tutor

k 2 hai aur percent 60: 60 x 3 x 2 / 200 = 1.8, isliye 2 seats. Sawaal A aur B pehle tutor 0 chahte hain aur phir tutor 1, C iska ulta. Pehli ichchhayein: A aur B tutor 0 bhar dete hain, C tutor 1 par baithta hai. Doosri: A tutor 1 ki aakhri seat leta hai, B wahan drop hota hai, C tutor 0 par drop hota hai. Sabke paas kam se kam ek seat hai.

**Kyun ye example?** Sawaal dar sawaal chalte to A aur B dono tutors bhar dete aur C khaali haath jaata.

### Brute force

Har tutor ki khaali seats ka counter rakho aur saari n x k ichchhayein ek ek karke dekho. Sahi hai, par Python mein dheema.

### Optimal

Ichchhaon ki table ko palto aur ek line banao, taaki saari pehli ichchhayein pehle aayein. Is line ko tutor ke hisaab se stable sort karo: har tutor ki ichchhayein ab saath khadi hain, purane kram mein. Position minus us tutor ke block ki shuruaat hi queue mein jagah hai. Jagah seats se kam ho to seat mil gayi. Ise purane kram mein wapas lao, baaki weights 0 karo aur milao.

## Code likho

Input padho, `seat_questions` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n (E log E + k log(n k) + k d)) hai aur extra space O(n (E + k)) hai.

Aam galti: Seats ko floats se nikaalna. Floats mein 1.1 x 10 11 se zara sa zyada hai, aur ceiling 12 de deta hai. Poore numbers surakshit hain.

**Har group ki queue bas ek stable sort aur ek ghatav hai.**
