## Samasya

**Range ke trucks usi range ke aage wale trucks se pehle nahi aa sakte. Times ka jod batao.**

```text
Input     Output
5 6       31
13020     24
2 2 3 5   37
3 1 5
1 1 4
3 3 5
1 4 5
3 1 5
```

Check trucks 2 aur 3 ko time 9 par le jaata hai. Phir do flyovers trucks 4 aur 5 ko ek ke baad ek 9 par uthate hain.

## Samasya samjho

- Flyover theek usse pehle ke times leta hai, aur sirf `l..r` ke trucks ke.
- Barabar times chalte hain: truck aage wale ke saath pahunch sakta hai.

> **Note:** Times kabhi kam nahi hote.

## Hal tak pahuncho

### Example 1: ek late truck

Times 2, 8, 3, 5, 9 lo. Ek drop hai, 8 aur 3 ke beech. Left se sabse bada time saath le jao: 2, phir 8. Trucks 3 aur 4 ko 8 milta hai. Aakhri ka time pehle se 9 hai, to wahan se aage kuch nahi badalta. Ab koi drop nahi hai, aur doosra flyover kuch nahi karta.

**Kyun ye example?** Isse dikhta hai ki kaam drop par hota hai, aur uska kharcha sirf ek baar lagta hai.

### Brute force

Ab tak ke sabse bade time ke saath group par chalo. Ye 500000 · 18000 = 9 billion steps hain.

### Optimal

Kisi jagah ko drop bolo agar uska time pichhle wale se kam hai. Flyover apni range ka har drop hataata hai. Check zyada se zyada ek jodta hai, theek `r` ke baad. Shuru me ek bhi nahi, to kul zyada se zyada `q` drops hain. Block me first, last, sum aur "no drop" rakho. Sabse bada time left se right le jao. Bina drop wala block waisa hi rehta hai agar uska pehla time kam nahi hai, aur assign hota hai agar uska aakhri time zyada nahi hai. Beech wale block me ek border hai, to wo ek raasta kholta hai. Drops wale blocks bhi khulte hain, aur har drop apne `log n` blocks ke raste ka kharcha deta hai.

## Code likho

Input padho, `exitTimes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:no-overtaking-flyover-times-run]]

Time complexity O((n + q) log n) amortized hai aur extra space O(n) hai.

Aam galti: dono halves me drop na ho to poore block ko bina drop ka maan lena, beech ke times compare kiye bina.

**Update sasta hai ye dikhane ke liye wo cheez dhoondho jise wo hamesha ke liye mitata hai.**
