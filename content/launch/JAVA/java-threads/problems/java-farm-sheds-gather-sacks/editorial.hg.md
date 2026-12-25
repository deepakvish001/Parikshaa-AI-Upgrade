## Samasya

**Ek order ke kai sheds kaise lock karein ki ek saath do orders kabhi ek doosre ka hamesha wait na karein?**

```text
Input               Output
4 2                 20
10 20 30 40         21 27
1 1 2 2 3 5
2 1 1 2 1 3 1 4 2
```

Pehla order shed 1 mein 10 boriyan laata hai, sheds 2 aur 3 se 5-5. Doosri line do alag orders ek saath chalati hai, aur har ek sirf apne sheds badalta hai.

## Samasya samjho

- Ginti badalte waqt order ke saare sheds ek saath locked hone chahiye.
- Do orders wahi sheds ulte roles mein le sakte hain.
- Poore farm ka ek lock allowed nahi: alag orders saath saath chalne chahiye.

> **Note:** boriyon ka direction locking ke order ke baare mein kuch nahi batata.

## Hal tak pahuncho

### Example 1: do crossing orders

Ek order shed 2 se shed 7 mein boriyan le jaata hai, doosra shed 7 se shed 2 mein. Har ek apna receiving shed pehle lock kare to ek ke paas 7, doosre ke paas 2, aur dono hamesha wait karte hain. Dono pehle 2 phir 7 lock karein to doosra shed 2 par rukta hai aur uske paas pehle ke kaam ka kuch nahi.

**Kyun ye example?** isme wait ka sabse chhota gola aur usse todne wala common order dikhta hai.

### Brute force

Orders ek ek karke lagane mein lock nahi chahiye aur ginti wahi aati hai, par yahan do threads sach mein saath chalte hain.

### Optimal

Order ke sheds jama karo, `id()` se sort karo aur usi order mein lock karo. Ginti badlo, phir `finally` mein unlock karo. Thread sirf apne saare held sheds se bade number wale shed ka wait karta hai, isliye wait ka gola ban hi nahi sakta. Doosre orders ke sheds chhue nahi jaate.

## Code likho

Input padho, `gather` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(s) hai.

Aam galti: pehle `into` lock karna aur phir sources, chahe sources sorted hon.

**Har lock ko number do aur sirf upar ki taraf chadho.**
