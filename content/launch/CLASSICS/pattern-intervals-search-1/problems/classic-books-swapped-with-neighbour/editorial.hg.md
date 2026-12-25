## Samasya

**Har poochhe gaye code ke liye lagbhag sorted shelf par us kitab ki jagah batao.**

```text
Input                  Output
7 3                    2
20 10 30 40 60 50 70   7
10 70 45               -1
```

Code 20 aur 10 wali kitabein, aur 60 aur 50 wali, aapas me badli gayi thi. To 10 jagah 2 par hai, 70 abhi bhi jagah 7 par, aur 45 kahin nahi.

## Samasya samjho

- Jagah left se, 1 se gini jaati hai.
- Har adla-badli do padosiyon ke beech hai, aur koi kitab do baar nahi aati.
- Jo code shelf par nahi, uska jawab `-1` hai.

> **Note:** Shelf sorted nahi hai, to aam binary search kitab ke paas se nikal sakti hai.

## Hal tak pahuncho

### Example 1: do adla-badli wali shelf par ek search

Shelf `2 1 3 5 4 6 7` lo aur 4 dhoondho. Beech index 3 hai jiska code 5 hai. Uske padosi 3 aur 4 hain, aur 4 index 4 par hai, to jagah 5 hai. Ab 1 dhoondho: jagah 3, 5 aur 4 me wo nahi. 1, 5 se chhota hai, to index 0 se 1 rakho, aur index 1 turant mil jaata hai.

**Kyun ye example?** Ek search beech ke bagal me khatam hoti hai aur doosri ko koodna padta hai, to tareeke ke dono hisse dikhte hain.

### Brute force

Har sawaal ke liye shelf par chalte jao jab tak code na dikhe. 50000 kitabon aur 50000 sawaalon par ye ek billion se zyada comparisons hain.

### Optimal

Us kitab ko socho jiski sahi jagah beech wali hai. Wo `mid-1`, `mid` ya `mid+1` par khadi hai. Ye teen jagah dekho. Code inme na ho to uski sahi jagah beech wali nahi hai. Saare codes alag hain, to beech wali kitab se compare karke taraf pata chalti hai. Beech ke left me do ya zyada jagah door wali hadd tak hi khoj rakhni padti hai, aur right me bhi yahi. Isliye do jagah aage badho.

## Code likho

Input padho, `findBook` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-books-swapped-with-nei-run]]

Time complexity O(q log n) hai aur extra space O(n) hai.

Aam galti: ek jagah aage badhna aur sirf beech dekhna, jo sirf poori tarah sorted shelf par sahi hai.

**Kram ek se bigda ho to check ek se chauda karo aur do se koodo.**
