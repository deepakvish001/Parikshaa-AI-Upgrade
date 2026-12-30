## Samasya

**Shaadi ka har step book karo, ya sab wapas do, chahe server kisi bhi action ke baad ruk jaaye.**

```text
Input                                               Output
3                                                   w1 do:hall do:cook
book w1 - hall:ok:0 cook:ok:0                       w2 do:hall do:cook undo:cook undo:hall
book w2 - hall:ok:0 cook:ok:0 band:no:0 tent:ok:0   w3 do:hall do:cook
book w3 2 hall:ok:0 cook:ok:0
```

`w2` me band `no` kehta hai. 3 companies ke beech koi common "sab undo karo" nahi hota, isliye runner cook aur phir hall wapas deta hai, har ek apni alag call se.

## Samasya samjho

- Crash jawab khota hai, asar nahi. Hall booked ho sakta hai, jabki runner ne `ok` kabhi suna hi nahi.
- Log aur companies ko ek saath nahi badla ja sakta. Unme se ek hamesha pehle hota hai.
- Isliye ek gap rahega hi, aur wo aisa hona chahiye jo nuksaan na kare.

> **Note:** Bina nuksaan wala gap hai "ho gaya, par log me nahi": phir poochne par `ok` milta hai aur kuch nahi badalta.

## Hal tak pahuncho

### Example 1: wapas ke raaste me crash

Steps hall, cook, band hain, aur band mana karta hai. Log me plan, hall aur cook hain. Cook wapas diya jaata hai, phir server band ho jaata hai. `resume` log padhta hai: hall aur cook booked the, isliye wo band se aage badhta hai. Jawab phir `no` hai. Wo cook ko undo karta hai, jisse kuch nahi badalta, aur phir hall ko.

**Kyun ye example?** In records ke bina runner cook ko phir `do` karta, kyunki wo ek baaki step jaisa dikhta hai.

### Brute force

Crash na hon to ek saada loop kaafi hai: pehle inkaar tak aage, phir wapas. Crash wale har run ka naap yahi hai.

### Optimal

Plan pehle likho, taaki aisi shaadi ke liye koi call na jaaye jise log nahi jaanta. Har `ok` ke baad ek record likho. Crash ke baad us pehle step se shuru karo jiska record nahi, usi code se jo normal run me chalta hai. End sabse aakhir me likho.

## Code likho

Ek `Runner` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(s) calls for s steps, O(r) to read r records after a crash hai aur extra space O(r) hai.

Aam galti: Call se pehle "booked" likh dena. Ye zyada surakshit lagta hai, par crash ke baad log aisi booking ki baat karta hai jo hui hi nahi.

**Pehle plan, har step ke baad note, aur jo note nahi hai use dohrao. Jahan inkaar samay ke saath badal sakta ho, wahan pehle undo se pehle inkaar bhi log me likho.**
