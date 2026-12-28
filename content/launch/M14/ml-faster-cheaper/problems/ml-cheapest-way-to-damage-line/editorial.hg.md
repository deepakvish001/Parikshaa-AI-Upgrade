## Samasya

**Label ke sawaal aise plan karo ki zyada se zyada kharch jitna ho sake kam ho, aur pehla sawaal batao.**

```text
Input   Output
1       7 1
3
5 2 4
```

Photo 1 ka kharch 2 hai aur ek photo bachti hai, us taraf jahan bure mein 5 lagta hai, isliye bill 7 hai.

## Samasya samjho

- Label 1 uske baad ki har photo tay kar deta hai, label 0 usse pehle ki har photo.
- Har step par bure jawaab ke liye taiyaar rehna hai.
- Saare labels 0 ya saare 1 ho sakte hain, isliye kinaare ki photos muft nahi hain.

> **Note:** Barabar kharch mein aadha karna sabse achha hai. Isliye hazaar photos ke sorted pool ko sirf lagbhag das labels chahiye.

## Hal tak pahuncho

### Example 1: mehenga beech

Costs 1, 1, 100, 1, 1. Beech wali pehle poocho to 100 plus bachi do photos ke 2: 102. Photo 1 pehle poocho to 1; daayein 100, 1, 1 bachta hai. Wahan photo 3 ko 1 mein poocho, phir photo 2 ko 100 mein: 101. Kul 102. Photo 0 pehle ho to 1 dekar 1, 100, 1, 1 bachta hai, jiska sabse achha 102 hai, isliye 103.

**Kyun ye example?** Mehengi photo se bacha nahi ja sakta jab badlaav uske paas ho sakta hai; plan sirf ye tay karta hai ki uske saath aur kya dena pade.

### Brute force

Bina yaad rakhe har sawaal aur dono jawaab aazmao. Har nayi photo par kaam teen guna hota hai, isliye 500 photos pahunch se bahar hain.

### Optimal

Unknown photos hamesha ek hissa banati hain, aur 500 photos mein sirf lagbhag 125,000 hisse hain. Maano `F(a, b)` photo `a` se `b` ke theek pehle tak ka sabse chhota sabse bura bill hai; khaali hisse ka 0. `i` poochne par `cost[i]` plus `F(a, i)` aur `F(i + 1, b)` mein se bada lagta hai. `i` par sabse chhota lo. Aakhri `a` se 0 tak peeche chalo, taaki chhote hisse taiyaar hon. NumPy ek hisse ke saare `i` ek saath dekhta hai.

## Code likho

Input padho, `cheapest_search` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n^3), with the inner loop done by NumPy hai aur extra space O(n^2) hai.

Aam galti: Dono taraf jod dena. Ek jawaab ke baad sirf ek taraf khuli rehti hai, isliye bada lo, sum nahi.

**Bure jawaab ke liye plan karo, aur chhote hisson se bade hisse banao.**
