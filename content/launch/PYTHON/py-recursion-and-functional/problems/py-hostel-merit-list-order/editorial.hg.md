## Samasya

**Register ko chhede bina teen rules wale order mein students ke names kaise return karein?**

```text
Input        Output
3            ravi asha meena
ravi 95 5    ravi
asha 80 0
meena 80 2
```

Ravi 95 marks ke saath aage hai. Asha aur Meena 80 par barabar hain, to late count tay karta hai aur 0 wali Asha 2 wali Meena se pehle aati hai. Doosri line dikhati hai ki register abhi bhi Ravi se shuru hota hai.

## Samasya samjho

- Har student ek tuple hai, to `s[0]` name, `s[1]` marks aur `s[2]` late count hai.
- Output ki doosri line us solution ko pakadti hai jo register ka order hi badal deta hai.

> **Note:** teeno rules ki importance ka order pakka hai, aur key mein wo usi order mein likhne hain.

## Hal tak pahuncho

### Example 1: do rules par poori tie

`(dev, 50, 1)`, `(anu, 50, 1)` aur `(kim, 60, 7)` lo. Inki keys `(-50, 1, "dev")`, `(-50, 1, "anu")` aur `(-60, 7, "kim")` hain. Sabse chhoti key Kim ki hai kyunki `-60`, `-50` se chhota hai, to Kim zyada late hone par bhi pehla hai. Anu aur Dev pehle do hisson par barabar hain, to name tay karta hai: Anu, phir Dev.

**Kyun ye example?** isse dikhta hai ki agla rule tabhi dekha jaata hai jab pehle wale sab tie hon.

### Brute force

Bache students ko scan karo, teen rules se best rakho, use hatao aur dobara karo. Ye sahi hai, par 2000 students par lagbhag bees lakh comparisons haath se likhne padte hain, aur har rule galat karna aasaan hai.

### Optimal

`sorted` har record ke liye `key` lambda ek baar chalata hai aur lautayi values se records ko order karta hai. Tuples item by item compare hote hain, isliye ek hi tuple teeno rules bata deta hai. Number ke aage minus lagane se ascending order descending ban jaata hai. Aakhir mein list comprehension sirf names rakhta hai. Cost `O(n log n)` hai.

## Code likho

Input padho, `merit_order` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: `students.sort(...)` chalana, jo caller ki list badal deta hai, ya `reverse=True` lagana, jo late count aur names ko bhi ulta kar deta hai.

**Key ko importance ke order mein tuple likho, aur jo number neeche jaane chahiye unhe negate karo.**
