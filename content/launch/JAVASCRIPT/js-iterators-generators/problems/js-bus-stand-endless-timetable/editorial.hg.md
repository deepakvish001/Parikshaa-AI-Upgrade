## Samasya

**Kai endless lists se ek badhti endless list kaise banayein, zaroorat se zyada padhe bina?**

```text
Input          Output
1              0 5 10 15 20
2 0 10 5 5 5   3 4
```

Services 0, 10, 20 aur 5, 10, 15 deti hain. Board 0, 5, 10, 15, 20 dikhata hai. Pehla source teen baar aur doosra chaar baar padha gaya, kyunki aakhri minute ke baad kuch nahi laaya jaata.

## Samasya samjho

- Saanjha minute har us source ko badhata hai jiske paas wo hai.
- Read counts tay karte hain ki source kab poochha jaaye: sirf generator resume hone par.

> **Note:** `yield` ke baad ka code tabhi chalta hai jab agli value maangi jaaye.

## Hal tak pahuncho

### Example 1: saanjha minute

Ek service 2 se har 2 par, doosri 3 se har 3 par lo. Waiting values 2 aur 3 hain, to 2 jaata hai. Resume par pehla source 4 par aata hai. Phir 3 jaata hai aur doosra 6 par aata hai. Phir 4 jaata hai. Aage 6 dono mein hai, ek baar jaata hai, aur dono badhte hain.

**Kyun ye example?** isme akele aur saanjhe dono minute hain.

### Brute force

Har source ki pehli `k` values lo, sort karo aur repeats hatao. Iske liye `k` chahiye jo generator ko pata nahi, aur ye zaroorat se bahut zyada padhta hai; poore source jama karna to kabhi khatam hi nahi hota.

### Optimal

`every` bina end condition wala loop hai jisme ek `yield` hai; ye safe hai kyunki har `yield` par ruk jaata hai. `together` pehle har iterator se ek value padhta hai. Phir hamesha: sabse chhoti waiting value dhoondo, yield karo, aur resume hone par uske barabar har waiting value badlo. Badalna `yield` ke baad hai, isliye board maangna band kare to koi extra read nahi hota.

## Code likho

Input padho, `together` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(s) per minute hai aur extra space O(s) hai.

Aam galti: `yield` se pehle hi agli values le aana. Minutes sahi aate hain, par sources ek baar zyada padhe jaate hain.

**Endless data mein sirf wahi aage badhao jo abhi use hua, aur tabhi jab dobara maanga jaaye.**
