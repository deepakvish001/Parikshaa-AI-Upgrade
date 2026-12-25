Club ki app ek saath do chase follow karti hai. Chase mein team ke paas `overs` overs hain aur `target` runs banane hain.

**Generator `innings(overs, target)` likho.** Iski pehli value kisi bhi ball se pehle ka state hai. Uske baad har `send(ball)` ek delivery deta hai, aur ye naya state `runs/wickets balls striker` wapas deta hai.

- `ball` ek text hai: `0` se `6` (legal ball par runs), `W` (legal ball par wicket, koi run nahi) ya `wd` (wide: 1 run, legal ball nahi).
- Batters ke numbers hain. Number 1 strike par hai, number 2 doosre end par. `W` ke baad agla number striker ki jagah leta hai.
- Legal ball par odd runs ends badal dete hain. Har 6th legal ball ke baad bhi ends badalte hain (wicket ke baad bhi). Wide kuch nahi badalti.
- Chase tab khatam hota hai jab `runs ≥ target` ho, warna jab 10 wickets gir jaayein ya overs khatam ho jaayein. Us delivery par generator yield nahi karta: wo `WIN`, `TIE` ya `LOSS`, phir `runs/wickets balls` **return** karta hai. `TIE` tab hai jab runs target se ek kam hon.

`balls` legal balls ginta hai. Generator ke aas paas ka program likha hua hai: wo har generator ko `next` se prime karta hai, balls bhejta hai, returned text print karta hai, aur khatam ho chuke generator ko bheji ball par `closed` print karta hai. Event `new` us chase ko naye generator se dobara shuru karta hai.
