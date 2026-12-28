## Samasya

**Mix jis space tak pahunchte hain usme zyada se zyada k layers ki sabse achhi table nikalo, aur wo kitna khoti hai.**

```text
Input       Output
2           3.671512 0.460800
2 2 1 0 1   3.865538 0.402305
3 0
0 4
1
1
2 2 1 1 1
3 0
0 4
1
1
```

Ek hi mix ki direction (0.6, 0.8) hai. Uski sabse achhi table ki strength 3.671512 hai, aur 1 - 13.48 / 25 = 0.4608 kho jaata hai.

## Samasya samjho

- Sirf mix ki space maayne rakhti hai, khud mix nahi.
- `l` mix use hote hain, aur ant mein `k` layers rakhi jaati hain.
- Jawab sabse achhe possible se kharab hota hai, aur har pass ke saath paas aata hai.

> **Note:** Extra mix sasta insurance hain. Jis strong layer ko ek random mix mushkil se dekhta hai, use doosra pakad leta hai.

## Hal tak pahuncho

### Example 1: strengths 100 aur 1

Ek mix mein do layers 1 aur 1 ke hisse mein hain. Pehle product ke baad wo 100 aur 1 hain. Ek pass ke baad 1000000 aur 1, 4 passes ke baad 10^18 aur 1. Computer ke number mein 16 digits hote hain, isliye doosri layer har column se gayab hai. Har product ke baad right angle par laane se doosra column ab bhi usi ki taraf hai.

**Kyun ye example?** Ye dikhata hai ki galti digits mein hai, formula mein nahi.

### Brute force

Y ko saikdon digits ke saath nikalo. Ye sahi hai, par har step hazaar guna dheema hai.

### Optimal

Har product ke baad usi space ke right angle wale columns Q rakh sakte ho, kyunki space ka product sirf space par tika hai. Ant mein bina limit ke sabse paas wali reachable table Q Q^T A hai. Q strengths nahi badalta, isliye Q^T A ko todo jisme l rows hain. Uski pehli k strengths hi T ki hain. Jo khoya wo poora sum of squares minus unka hai.

## Code likho

Input padho, `sketch_layers` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(p · m · n · l) hai aur extra space O(m · n) hai.

Aam galti: Shuru se hi sirf k mix rakhna. l - k extra mix hi pehli k ko achha banate hain.

**Badi table ko chhoti, saaf khidki se dekho, aur har baar dekhne ke baad khidki saaf karo.**
