## Samasya

**Ek walk trunk ke andar trunk mein kaise jaaye, aur har trunk pahunchne par hi khole?**

```text
Input             Output
( 5 ( 2 3 ) 4 )   1 5 1
3                 2 5 2
1 2 5             1 4 2
```

Pehli request bahari trunk se 5 leti hai. Doosri chhote trunk mein jaakar 2 aur 3 leti hai. Teesri bahari trunk mein lautti hai aur sirf 4 paati hai.

## Samasya samjho

- Saari requests ek hi walk use karti hain, isliye use rukna aur usi jagah se chalna aana chahiye.
- Khuli ginti batati hai ki trunk jaldi ya do baar to nahi padha.

> **Note:** gehrai tay nahi hai, isliye kitne bhi nested loops kaafi nahi.

## Hal tak pahuncho

### Example 1: band rehne wala trunk

`( 4 1 ( 7 ) )` lo aur 2 daam maango. Walk bahari trunk kholta hai, 4 deta hai, 1 deta hai aur ruk jaata hai. Chhote trunk tak pahuncha nahi, to ek hi trunk khula. Teesra daam use kholta hai aur 7 deta hai.

**Kyun ye example?** isse lazy walk aur pehle sab jama karne wale walk mein farak dikhta hai.

### Brute force

Trunk aur uske andar position ke pairs ka stack rakho aur haath se chalo. Sahi hai, par jo recursion khud yaad rakhti hai wo tum sambhalte ho.

### Optimal

`trunk.contents` par loop chalao. Daam ho to `yield` karo. Trunk ho to `yield from props(thing)`: andar wale walk ka har daam seedha caller tak jaata hai, aur wo khatam ho to bahar wala loop aage badhta hai. Har level ek ruka hua generator hai, to memory sirf gehrai jitni.

## Code likho

Input padho, `props` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total words * depth) hai aur extra space O(depth) hai.

Aam galti: `yield from` ke bina `props(thing)` call karna generator banata hai aur phenk deta hai.

**`yield from` ek generator ko doosra udhaar lene deta hai jab tak wo khaali na ho.**
