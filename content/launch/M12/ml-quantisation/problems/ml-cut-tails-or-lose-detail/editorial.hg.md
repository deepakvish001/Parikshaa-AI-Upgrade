## Samasya

**K cut lines mein se sabse kam mean squared error wali line dhoondho, aur us error ko katne aur round hone mein baanto.**

```text
Input                             Output
1                                 3 0.536666667 0.426666667 0.110000000
6 2 5
2.20 -2.00 1.80 0.30 -0.10 4.00
```

Line 2.4 sirf 4 ko kaatti hai, aur marks ko 2.2, -2 aur 1.8 ke paas laati hai, jinhe 4 wali line bura round karti hai.

## Samasya samjho

- Dono hisse `n` se divide hote hain, isliye milkar wahi error bante hain.
- Theek line par baitha number kata hua nahi hai.
- Error sirf ek baar gir kar nahi badhta; jab numbers ek mark se doosre par jaate hain to chhoti lehrein aati hain.

> **Note:** Sabse achhi line bits par depend karti hai. Zyada bits mein marks waise bhi paas hote hain, isliye kam kaatna sahi rehta hai.

## Hal tak pahuncho

### Example 1: chaar numbers, ek bahut door

1, 1, -1, 5 lo, b = 2 aur K = 5 ke saath. Line 1 pehle teen ke liye exact hai aur 5 ko kaatti hai: 16 / 4 = 4. Line 5 pehle teen ko 0 bana deti hai: 3 / 4 = 0.75. Line 4 un par 3 khoti hai aur 5 par 1: 4 / 4 = 1. Line 5 jeetti hai.

**Kyun ye example?** Isse dikhta hai ki kaatna hamesha sahi nahi: door ka number apni doori ka square leta hai.

### Brute force

Har line ke liye numbers par loop chalao. 100,000 numbers aur 400 lines par ye Python mein 40 million baar round karna hai, bahut dheema.

### Optimal

Bina sign ki values ek baar lo, kyunki dono taraf ek jaisi hain. Har line ke liye poore array ko doori se divide karo, round karo, `top` par roko aur wapas multiply karo; farq ka apne hi saath dot product error deta hai. Saare errors rakho, sabse kam ke kaafi paas wala pehla lo, aur sirf usi ko baanto.

## Code likho

Input padho, `best_line` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n * K) hai aur extra space O(n + K) hai.

Aam galti: Error ke pehli baar badhte hi ruk jaana. Chhoti lehar aage ki kahin behtar line ko chhupa sakti hai.

**Kinaron par thoda kharch karo jab beech mein zyada bachta ho.**
