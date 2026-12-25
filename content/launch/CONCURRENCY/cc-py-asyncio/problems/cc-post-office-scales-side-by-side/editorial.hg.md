## Samasya

**Saare parcels ek saath kaise tolo aur phir bhi weights parcel ke order mein do?**

```text
Input   Output
3       250 900 40
250 3   1 2 0
900 1   3
40 2
```

Teeno taraazu saath chalte hain. Turns ki wajah se wo `1`, `2`, `0` order mein khatam hote hain, par return hui list phir bhi parcel `0`, `1`, `2` ki hai. Teeno ek saath busy the.

## Samasya samjho

- `weigh(i)` ek coroutine deta hai; jab tak use await na karo ya task na banao, wo kuch nahi karta.
- Line 2 khatam hone ka order dikhati hai, line 1 ko parcel order rakhna hai.

> **Note:** results ka order aur khatam hone ka order do alag cheezein hain.

## Hal tak pahuncho

### Example 1: pehla parcel dheema

Do parcels lo, pehle ko 4 turns aur doosre ko 1 chahiye. `gather` dono calls ko task banakar shuru karta hai. Doosra 1 turn baad khatam hota hai, pehla 4 ke baad. `gather` dono ka wait karta hai aur pehla weight pehle deta hai, kyunki wo pehle pass hua tha.

**Kyun ye example?** isse dikhta hai ki tez parcel list mein aage nahi kood jaata.

### Brute force

`weigh(0)` ko await karo, phir `weigh(1)`, aur aage. Weights sahi aate hain, par har taraazu pichle ka wait karta hai, to total time saare turns ka sum hai aur ek time par ek hi taraazu busy hota hai.

### Optimal

Coroutine object apne aap nahi chalta. `asyncio.gather` har ek ko task mein lapetta hai, aur event loop har await par tasks ke beech badalta hai. Isliye saare taraazu saath aage badhte hain, aur total time sabse dheeme taraazu jitna hai, sum nahi. `gather` har result ko uske argument ki position par rakhta hai, to sorting ki zarurat nahi. Parcel na ho to khaali list milti hai.

## Code likho

Input padho, `weigh_all` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total turns) hai aur extra space O(n) hai.

Aam galti: `as_completed` se results jama karna, jo khatam hone ke order mein dete hain.

**Sabko saath shuru karo, order `gather` sambhal lega.**
