## Samasya

**Venue aur ek express road aise chuno ki total travel time sabse kam ho.**

```text
Input       Output
5           20
3 1 1 2 1
1 2 5
2 3 2
2 4 4
4 5 6
```

8 teams hain. Roads ke kharch chhote side gune minute hain: 3·5, 1·2, 3·4 aur 1·6, total 35. 15 hatane par 20 bachta hai.

## Samasya samjho

- Har team venue tak ke ek hi raaste se jaati hai.
- Express road 0 minute leti hai, raasta wahi rehta hai.
- Total bada hota hai, isliye 64 bit lo.

> **Note:** Pehle venue mat dhoondo. Socho ki ek road ka kharch kam se kam kya hoga.

## Hal tak pahuncho

### Example 1: chaar towns ki line

Line wale towns me teams 2, 1, 1, 6 aur roads 3, 5, 1 minute ki hain. Kul 10 teams. Pehli road unhe 2 aur 8 me baantti hai, kharch 6. Doosri 3 aur 7 me, kharch 15. Teesri 4 aur 6 me, kharch 4. Total 25, sabse bada 15, jawab 10.

**Kyun ye example?** Yahan sabse slow road hi sabse busy hai, par niyam product ko compare karta hai.

### Brute force

Har express road aur har venue ke liye saari distances jodo. Ye lagbhag n^3 kaam hai.

### Optimal

Road towns ko do sides me baantti hai jinme s aur S - s teams hain. Venue kahin bhi ho, inme se ek group ko paar karna padega, to road ka kharch kam se kam t · min(s, S - s) hai. Aisa town hota hai jahan har road sirf chhoti side paar karti hai (weighted middle), aur wo minutes par depend nahi karta. To total in kharchon ka jod hai. Express road ek term ko 0 karti hai, isliye sabse bada hatao. Tree ka ek walk har s de deta hai.

## Code likho

Input padho, `leastTravel` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:finals-venue-one-express-road-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: sabse slow road ko express banana, bina dekhe ki kitni teams use karti hain.

**Tree me total ko road dar road gino.**
