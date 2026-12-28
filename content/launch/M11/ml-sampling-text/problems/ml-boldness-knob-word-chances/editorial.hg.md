## Samasya

**Scores ki ek list ko kai temperatures par chances mein badlo, temperature 0 aur bahut bade scores par bhi.**

```text
Input            Output
1                0.665241 0.244728 0.090031
3 3              0.506480 0.307196 0.186324
2.00 1.00 0.00   1.000000 0.000000 0.000000
1.00 2.00 0.00
```

Sabse achhe score se farq 0, 1 aur 2 hain. Temperature 1 par powers 1, 0.3679 aur 0.1353 hain, aur unke sum se baantne par pehli row milti hai.

## Samasya samjho

- Sirf scores ke beech ka farq matter karta hai, khud scores nahi.
- Jawab ki har row ka sum 1 hai.
- Temperature 0 formula mein nahi daal sakte; uska apna rule hai.

> **Note:** Temperature girta hai to formula khud 0 wale rule ki taraf jaata hai: barabar words ke chances barabar rehte hain aur baaki sab 0 ki taraf jaate hain.

## Hal tak pahuncho

### Example 1: do bahut bade scores

Scores 1002 aur 1000, temperature 2. Farq 0 aur -2 hain, 2 se baantne par 0 aur -1. Powers 1 aur 0.367879 hain, unka sum 1.367879 hai, aur chances 0.731059 aur 0.268941 hain.

**Kyun ye example?** 501 ki power abhi bhi ek number hai, par temperature 1 par 1002 ki power number nahi rehti.

### Brute force

Har word ke liye poora sum dobara nikalo. 5,000 words par ek temperature ke liye ye 25 million powers hain.

### Optimal

Saare scores se sabse zyada score ghatao. Chances wahi rehte hain, kyunki fraction ke upar aur neeche dono ek hi number se bante hain. Ab sabse badi power 1 hai aur sum kam se kam 1, isliye na overflow ho sakta hai na 0 se division. Temperatures ko doosra axis do aur ek hi division se poori table ban jaati hai. Temperature 0 wali rows ko sabse upar wale words ke nishaan milte hain, unki ginti se bante hue.

## Code likho

Input padho, `word_chances` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k n) hai aur extra space O(k n) hai.

Aam galti: Bade scores ko ek tay limit par kaat dena. Overflow ruk jaata hai, par do alag bade scores barabar ho jaate hain aur unhe barabar chance milta hai.

**Pehle maximum ghatao, phir temperature ko farq kheenchne ya sikodne do.**
