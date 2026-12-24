## Samasya

**Ek sponsor offer use karke sabse sasta connected road plan aur uska offer batao.**

```text
Input     Output
4 5       12 4
1 2 4 0
2 3 5 1
3 4 6 0
1 4 9 6
1 3 8 2
```

Seedha plan 15 ka hai. Road 4 tab 3 ki hoti hai aur 6 wali road ko hata deti hai, 12 milta hai. Koi aur offer isse neeche nahi jaata.

## Samasya samjho

- Sirf ek offer ginta hai, aur sirf bani hui road ka.
- Offers kaam na aayein to road number 0.
- Rakam karib 2 · 10^13 tak ja sakti hai, isliye 64 bits lo.

> **Note:** Extra roads banane se fayda nahi, kyunki offer ke baad bhi koi road negative nahi hoti.

## Hal tak pahuncho

### Example 1: ek triangle

3 aur 7 cost ki do roads ek line me lo, aur 10 cost ki teesri road jo triangle poora kare, offer 8. Seedha plan 10 ka hai. Teesri road zabardasti lo to 10 + 10 - 7 = 13, aur offer ke baad 5.

**Kyun ye example?** Sabse saste plan se bahar ki road apne offer ki wajah se best ban jaati hai.

### Brute force

Har offer try karo aur har baar sabse sasta tree dobara banao. 20000 roads par ye 400 million road checks hain, bahut slow.

### Optimal

Kruskal se sabse sasta tree ek baar banao. Road j zabardasti daalne par loop banta hai, aur best sudhaar uske siron ke beech tree path ki sabse mehengi road hatana hai. To rakam `total + w - high - s` hai. `high` jaldi nikaalne ke liye groups ko size se jodo, path compression ke bina, aur har child par jodne wali road ka cost rakho. Forest ooncha nahi hota, aur cost upar badhta hai. Jis sire ka link sasta ho use upar le jao jab tak dono mil na jaayein.

## Code likho

Input padho, `bestPlan` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:sponsor-road-discount-cheapest-run]]

Time complexity O((n + m) log m) hai aur extra space O(n + m) hai.

Aam galti: sirf un roads ke offers dekhna jo pehle se sabse saste plan me hain.

**Zabardasti liya gaya edge apne daam minus sabse mehenge badle ja sakne wale edge ka padta hai.**
