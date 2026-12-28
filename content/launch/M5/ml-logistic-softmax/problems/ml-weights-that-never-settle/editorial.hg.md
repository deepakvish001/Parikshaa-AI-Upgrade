## Samasya

**Bilkul pakka batao ki do weights wale logistic loss ka ek best point hai, bahut se hain ya koi nahi, aur wo value nikaalo jisse neeche wo nahi ja sakta.**

```text
Input     Output
2         never 0.000000000
3         one 1.909542505
2 1 1
1 3 1
-1 -2 0
3
2 1 1
-1 1 1
0 3 0
```

Case 1 mein teeno ghumaye hue matches upar aur daayein ishaara karte hain, isliye badhte weights sabko muft kar dete hain aur floor 0 hai. Case 2 mein teeno teeron ke beech ke saare gaps aadhe chakkar se kam hain.

## Samasya samjho

- Haara hua match wahi hai jo dono signs ulte karke jeeta hua match.
- Aage wala teer hamesha sasta hota jaata hai, peeche wala mehnga, bagal wale ki price wahi rehti hai.
- Barabar teams wale matches har ek log 2 jodte hain aur word nahi badalte.

> **Note:** Kisi bhi size ki penalty `never` aur `many` dono ko theek kar deti hai, ye ek aur wajah hai ki libraries use apne aap lagati hain.

## Hal tak pahuncho

### Example 1: ek unit ka farq

Teer (3, 5) aur (-6, -10) ek line par hain, aur (-1, -1) uske ek taraf hai. Us taraf chalte jaane se teesra muft ho jaata hai, isliye word `never` hai aur floor pehle do ka best hai. (1, 1) jodne par line ke doosri taraf bhi ek teer hai. Ab har disha ke peeche ek teer hai: word `one` hai.

**Kyun ye example?** Isme bilkul aadha chakkar hai, wahi case jo saaf split wala test chhod deta hai.

### Brute force

Har teer teen dishayein deta hai, har ek saare teeron ke saamne: 50,000 matches par ye billions products hain.

### Optimal

Teeron ko angle se sort karo. Padosi $u$, $v$ ke liye products $u_1 v_2 - u_2 v_1$ aur $u \cdot v$ poore numbers hain aur gap bilkul sahi batate hain. Gap aadhe chakkar se zyada, ya saare teer ek hi disha mein: `never`, aur sab muft ho sakte hain. Aadhe chakkar ya usse bada koi gap nahi: har disha ke peeche ek teer hai, loss har taraf chadhta hai, aur teer ek line par na hone se wo sach mein muda hua hai, isliye `one`. Dono taraf bilkul aadhe chakkar ka gap: sab ek line par hain, `many`. Sirf ek taraf: `never`, aur floor line wale teeron ka best loss hai. Unhe ek teer ke multiples ki tarah likho aur ek hi weight par minimise karo.

## Code likho

Input padho, `settle` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: Optimiser chala kar dekhna ki weights bade hain ya nahi. Line se ek unit hate teeron ke liye weights finite aur bade hote hain, aur line par wo itna dheere badhte hain ki kisi ko dikhta nahi.

**Har disha ke peeche dekho: wahan ka teer weights ko rokta hai, khaali aadha chakkar unhe jaane deta hai.**
