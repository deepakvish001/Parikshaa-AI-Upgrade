## Samasya

**Paanch losses ke liye pata karo ki har row apna andaaza kis taraf le jaana chahti hai aur har leaf ka sabse achha ek step kya hai.**

```text
Input            Output
2                1.000000 1.000000 -1.000000 1.000000 0.000000
absolute 0 5 2   2.500000 -2.000000
10 12 7 20 9     0.000000 0.750000 0.750000 0.750000
8 9 9 10 9       3.000000
0 0 1 0 0
pinball 75 4 1
5 6 8 14
5 5 5 5
0 0 0 0
```

Case 1 mein leaf 0 ke gaps 0, 2, 3 aur 10 hain. Do 2.5 se neeche hain aur do upar, isliye beech se hatne par kisi ka fayda nahi. Door wali value 10 se farq nahi padta.

## Samasya samjho

- Pull slope ka minus hai, isliye uska sign batata hai ki andaaza kis taraf jaayega.
- Pull aur step do alag jawab hain: sirf `squared` mein step pulls ka mean hai.
- Bina rows wali leaf ko bhi apna 0 chahiye.

> **Note:** Sirf do chhote hisse loss par tike hain. Baaki boosting daam, chance aur quantile sabke liye ek hi hai.

## Hal tak pahuncho

### Example 1: ek leaf mein teen khet

Gaps 1, 2 aur 9. Squared 4 deta hai. Absolute 2 deta hai. Pinball 80 percent ke saath 3 mein se rank 3 maangta hai, yaani 9. Huber 1 ke saath 2 se shuru hota hai, -1, 0 aur 7 ko -1, 0 aur 1 banata hai, aur 2 par hi rehta hai.

**Kyun ye example?** Ek bada gap dikhata hai ki alag losses use kitna alag sunte hain.

### Brute force

Har leaf ke liye saari rows ek baar dekho. 25,000 rows aur 10,000 leaves par ye 250 million checks hain.

### Optimal

Saare pulls ek array formula hain. Steps ke liye leaf aur phir gap se sort karo, taaki har leaf ek block ho. Beech ke ranks median dete hain, aur rank `ceil(p * size / 100)` sabse chhota achha pinball step deta hai. Mean aur logistic ke sums leaf number se jodkar milte hain.

## Code likho

Input padho, `one_round` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) hai aur extra space O(n + L) hai.

Aam galti: Har loss mein pulls ke mean ko step maan lena. `absolute` mein wo hamesha -1 aur 1 ke beech rahega, chahe andaaze kitne bhi door hon.

**Slope tree ko batati hai kidhar jaana hai; loss khud har leaf ko batata hai kitna jaana hai.**
