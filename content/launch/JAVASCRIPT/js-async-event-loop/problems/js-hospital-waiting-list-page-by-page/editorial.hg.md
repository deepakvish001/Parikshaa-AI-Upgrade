## Samasya

**Names ek ek karke kaise dein aur page tabhi fetch karein jab zaroorat ho?**

```text
Input         Output
3             fetch 0
2 Asha Ravi   call Asha
0             call Ravi
1 Meena       seen: 2
2             fetch 0
2 3           call Asha
              call Ravi
              fetch 1
              fetch 2
              call Meena
              seen: 3
```

Doctor ek page 0 se do naam padhkar break karta hai, isliye aur kuch fetch nahi hota. Doctor do teesra naam maangta hai, to generator page 1 laata hai, use khali paata hai, aur page 2 laata hai.

## Samasya samjho

- `fetch` lines batati hain ki tumhare code ne kaunse pages maange.
- Naya generator phir page 0 se shuru hota hai.
- `break` generator ko wahin band kar deta hai jahan wo ruka hai.

> **Note:** list kab khatam hai ye `more` batata hai, naamon ki ginti nahi.

## Hal tak pahuncho

### Example 1: page ki seema par rukne wala doctor

Pages mein A, B aur phir C hai. `k = 2` wala doctor A aur B leta hai aur tab break karta hai jab generator B ke `yield` par ruka hai. Page 1 fetch karne wali line chali hi nahi. `k = 3` par generator resume hota hai, naam khatam paata hai, `more` dekhta hai aur page 1 laata hai.

**Kyun ye example?** seema par theek rukna hi wo jagah hai jahan jaldi fetch karna pakda jaata hai.

### Brute force

Saare pages ek array mein fetch karo aur usme se yield karo. Naam sahi hain, par ek patient chahne wale doctor ke liye bhi 200 pages load hote hain.

### Optimal

Fetch ko generator ke loop ke andar rakho. `await getPage(i)`, phir names `yield*` karo, phir `more` false ho to return. Generator har `yield` par ruka rehta hai, isliye agla fetch tabhi hota hai jab reader dobara maange. Khali page kuch yield nahi karta aur loop aage badh jaata hai.

## Code likho

Input padho, `waitingList` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k + pages fetched) hai aur extra space O(c) hai.

Aam galti: khali page aate hi loop khatam kar dena; aage ke pages wale patients kabhi nahi bulaye jaate.

**Generator wo kaam nahi karta jo kisi ne maanga hi nahi.**
