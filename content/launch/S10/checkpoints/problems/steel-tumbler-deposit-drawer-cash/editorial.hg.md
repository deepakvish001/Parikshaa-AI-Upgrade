## Samasya

**Shuru ka sabse kam cash nikalo jab zyada se zyada ek vyakti aage ja sakta hai.**

```text
Input        Output
4            4
-3 -4 5 -2
```

Diye gaye kram me totals -3, -7, -2, -4 hain, to 7 chahiye. Teesre vyakti ko pehle rakho to 5, 2, -2, -4 bante hain, aur 4 chahiye. Poori line ka jod -4 hai, to kisi bhi kram me 4 se kam nahi chalega.

## Samasya samjho

- Shuru ka cash running total ke sabse neeche point ko cover karna chahiye.
- Ek vyakti ko hatane se sirf uski purani jagah se pehle ke totals badalte hain.
- Jawab 0 bhi ho sakta hai, aur 32 bits se bahut bada bhi.

> **Note:** Poori line ka jod kisi bhi kram me nahi badalta.

## Hal tak pahuncho

### Example 1: der se khada ek dene wala

-6, -1, 8 lo. Totals -6, -7, 1 hain, to 7 chahiye. 8 wale ko pehle bulao: totals 8, 2, 1 hain, kuch nahi chahiye.

**Kyun ye example?** Der se khada ek dene wala hi wo case hai jahan aage laana sabse zyada madad karta hai.

### Brute force

Har vyakti ko aage rakho aur har baar line chalo. 100000 logon par ye karib 10 billion steps hai.

### Optimal

`total` running totals hain. Vyakti `j` pehle jaaye to `j` se pehle ka har total `x[j]` jodne se badalta hai, khaali shuruaat bhi. `j` aur uske aage ke totals wahi rehte hain. To sabse neecha point `x[j] + before` aur `after` me se chhota hai, jahan `before` prefix minimum aur `after` suffix minimum hai. Kisi ko na hatane ka chunav bhi rakho. Jawab sabse achha neecha point hai, positive karke, ya 0.

## Code likho

Input padho, `smallestCash` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:steel-tumbler-deposit-drawer-c-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: sabse zyada paise dene wale ko bulana, ye dekhe bina ki wo kahan khada hai.

**Jab ek element hilta hai, to dekho kaun se running totals badalte hain aur kaun se nahi.**
