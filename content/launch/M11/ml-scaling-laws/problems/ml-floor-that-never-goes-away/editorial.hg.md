## Samasya

**Weighted losses par floor wali girti power law fit karo, exponent list se chunkar.**

```text
Input                  Output
1                      0.500000000 1.000000000 2.000000000 0.000000000
3 2 16
1 4 16
5.0000 3.0000 2.0000
1 1 1
0.50 1.00
```

b = 0.5 par teeno points $u$ mein ek hi line par hain, floor 1 aur factor 4 ke saath. Size 16 par law naapa hua 2 hi wapas deti hai.

## Samasya samjho

- Floor wo hai jo tab bhi bachta hai jab size ki koi seema na ho.
- 20 baar train hua size law ko ek baar wale se 20 guna zor se kheenchta hai.
- Flat law har exponent ki hai, isliye use $b = 0$ ke saath bataya jaata hai.

> **Note:** Floor un sizes ke baare mein andaaza hai jo kisi ne train nahi kiye. Sizes ka daayra patla ho to kai floors lagbhag barabar fit hote hain.

## Hal tak pahuncho

### Example 1: zero se neeche ka floor

u = 1, 0.5, 0.25 aur losses 6, 2, 1 lo, weights barabar. Means 0.5833 aur 3 hain. Products ka sum 2 aur squares ka 0.2917 hai, isliye a = 6.857 aur c = -1. Ye allowed nahi. c = 0 par a = 7.25 / 1.3125 = 5.524.

**Kyun ye example?** c = 0 ke saath a = 6.857 rakhne par pehla point 0.857 se chhootta; naya factor error ko behtar baantta hai.

### Brute force

Har exponent ke liye floor aur factor ke bahut saare jode aazmaao. 1000 by 1000 ki moti table bhi formula se ek million guna kaam hai.

### Optimal

Ek exponent ke liye $E$, $(c, a)$ par ek katora hai, aur weighted means uska sabse neecha point dete hain. Us point par $c < 0$ ho to sabse achha allowed point kinare $c = 0$ par hai, jahan $a = \sum w u y / \sum w u^2$. $a \le 0$ ho to sabse achha flat weighted mean hai. Sizes ko sabse chhote se bhaag dene par $u$ 0 aur 1 ke beech rehta hai. Matrix products ye saare exponents ke liye ek saath karte hain.

## Code likho

Input padho, `find_the_floor` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n · q) hai aur extra space O(n · q) hai.

Aam galti: Floor ko 0 kar dena par factor phir se na nikalna.

**Jo ek number mushkil hai use scan karo, aasaan numbers formula se nikalo.**
