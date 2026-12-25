## Samasya

**Kam se kam paisa do, jabki har din ko ab tak aayi vans se apni bottles milen.**

```text
Input    Output
4        140
2 5 10
4 1 30
1 3 20
2 0 5
```

Sample 1 me din 1 par 2 bottles 10 me. Din 2 ko 4 chahiye: 10 wali bachi 3 aur 30 wali 1. Din 3 ek bottle 20 me aur din 4 do aur 20 me leta hai. Paisa 20 + 60 + 20 + 40, yaani 140.

## Samasya samjho

- Van sirf apne din aur baad wale dinon ke kaam aati hai.
- Khareedi bottles kharab nahi hoti, to pehle khareedna allowed hai.
- Aaj ki van ka aaj use hone ka koi khaas haq nahi.

> **Note:** Total 32 bits se bada ho sakta hai, to 64-bit number lo.

## Hal tak pahuncho

### Example 1: mehengi van jo phir bhi chahiye

Din 1 par 4 bottles 50 me aur din 2 par 2 bottles 1 me, aur din 3 ko 5 chahiye. 2 bottles 1 me lo, phir 3 bottles 50 me. Paisa 152 hai.

**Kyun ye example?** Sabse sasta offer kaafi nahi hai, to program ko mehenga offer bhi yaad rakhna padta hai.

### Brute force

Har khareed se pehle ab tak ki saari vans me sabse sasti bachi van dhoondho. 40000 dinon par ye karib 800 million baar dekhna hai.

### Optimal

Socho ki khareed tabhi tay hoti hai jab bottle use hoti hai. Jab din i ko bottle chahiye, din i tak ki koi bhi van apne price par de sakti hai. Sabse sasti lo. Isse baad wale dinon ka nuksaan nahi hota: abhi khula har offer baad me bhi khula hai, to sasti bacha kar mehengi use karne wale plan ko ulta karne se paisa badhta nahi. Offers min-heap me rakho. Aaj ka offer daalo, phir zaroorat poori hone tak top se lo. Heap pehle khaali ho to -1 print karo.

## Code likho

Input padho, `cheapestSupply` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:saline-bottles-from-the-daily-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: sirf sabse accha price yaad rakhna aur bhool jaana ki uska stock khatam hota hai.

**Jab offers kabhi expire nahi hote, to har demand ko khule offers me sabse saste se bharo.**
