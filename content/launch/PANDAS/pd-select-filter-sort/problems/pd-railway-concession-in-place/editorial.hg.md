## Samasya

**Jo table caller ke paas hai, uski chuni hui rows kaise update karein?**

```text
Input      Output
1          450:CHECK 150:- 100:-
3 50 400
30 450
65 200
40 100
```

Doosri ticket ka fare 200 se 150 hota hai kyunki passenger 65 ka hai, aur sirf pehla fare 400 tak pahunchta hai, isliye sirf pehli ticket mark hoti hai.

## Samasya samjho

- Function kuch return nahi karta; jo table andar di gayi wahi print hoti hai.
- Dono rules purana fare padhte hain.
- Fare `0` par ruk jaata hai.

> **Note:** filter ki hui copy par assignment program ko rokti nahi, par kuch badalti bhi nahi.

## Hal tak pahuncho

### Example 1: discount jo limit paar kare

`off = 30`, `limit = 90` lo aur ticket jisme age 72 aur fare 100. Purana fare 100 90 tak pahunchta hai, isliye ticket mark hoti hai. Passenger senior hai, to fare 70 ho jaata hai. Result `70:CHECK` hai.

**Kyun ye example?** discount ke baad fare limit se neeche hai, isliye dono checks ka order matter karta hai.

### Brute force

Tickets par loop chalao, purana fare padho, mark tay karo, phir passenger 60 ya zyada ka ho to fare kam karo. Ye sahi aur linear hai, par badi table par pandas mein row by row karna slow hai.

### Optimal

Pehle dono boolean masks banao, jab table abhi badli nahi hai. Phir `tickets.loc[mask, "fare"]` aur `tickets.loc[mask, "mark"]` se assign karo. Ek `loc` call rows aur column saath batata hai, isliye pandas asli table mein likhta hai. pandas 3 mein `tickets[mask]["mark"] = ...` jaisa form hamesha temporary copy mein likhta hai. `clip(lower=0)` lagao taaki discount zero par ruke.

## Code likho

Input padho, `revise_tickets` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) per case hai aur extra space O(n) hai.

Aam galti: chained indexing, ya fare badalne ke baad doosra mask banana.

**Ek `loc`, rows aur column saath, aur masks pehli likhai se pehle.**
