## Samasya

**Training ki wo taakat dhoondho jahan judge ko khush karna kaam aana band ho jaata hai, aur batao ki kitna mila aur robot kitna hila.**

```text
Input                           Output
2                               0.693147 0.055556 0.105360
1 5                             2.000000 0.380797 0.327813
3
-0.916291 -0.693147 -2.302585
0 1 2
0 1 0
1 2
2
-0.693147 -0.693147
0 1
0 1
```

Sirf beech wala reply kaam ka hai. Taakat log 2 tak uska chance badhta hai; uske baad aakhri reply use chheen leta hai.

## Samasya samjho

- Saare messages ki taakat ek hi hai, isliye unke slopes ka mean lete hain, unki chotiyon ka nahi.
- Judge ke marks ka mean kabhi nahi girta: uska slope ek variance hai.
- Kitna hila, ye jhuke hue chances se base chances tak ka KL hai.

> **Note:** Shuru mein judge ke liye koi reply kharab hona zaroori nahi tha. Oonche marks wali ek kam dikhne wali chaal kaafi hai: uska chance sabse tez badhta hai.

## Hal tak pahuncho

### Example 1: taakat 0 par slope

Chances 0.4, 0.5, 0.1, marks 0, 1, 2, keemat 0, 1, 0. Marks ka mean 0.7, keemat ka mean 0.5, product ka mean 0.5. Covariance 0.5 - 0.7 * 0.5 = 0.15 hai, isliye training madad karti hai. Taakat log 2 par chances 2/9, 5/9, 2/9 hain: marks ka mean 1, product ka mean 5/9, covariance 5/9 - 1 * 5/9 = 0.

**Kyun ye example?** Wahi teen numbers mod se pehle plus sign dikhate hain aur mod par 0.

### Brute force

Slope ko jodon par likho: chance guna chance guna marks ka farq guna keemat ka farq. Ye bilkul sahi hai, par 1,000 replies wale ek message mein har step par aadha million jode hain.

### Optimal

Jhuke hue chance ka slope hai chance guna (mark - marks ka mean). Isliye keemat ke mean ka slope marks aur keemat ka covariance hai. Grouped sums se messages par uska mean lo. Taakat 0 par wo 0 se upar nahi to 0 return karo; `top` par ab bhi 0 se upar hai to `top` return karo; warna range ko lagbhag 50 baar aadha karo. Kitna hila, wo naye chances ke saath log(naya / base) ka mean hai.

## Code likho

Input padho, `when_marks_lie` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(S * log(top / precision)) hai aur extra space O(S) hai.

Aam galti: Sabse bada J dhoondhna. Choti ke paas J step ke square se badalta hai, isliye 0.00001 ka step use lagbhag 0.0000000001 badalta hai, jo J ke ek million ke paas hone par kho jaata hai.

**Judge ki baat tab tak maano jab tak, tumhare abhi ke replies mein, pasand ka matlab achha ho.**
