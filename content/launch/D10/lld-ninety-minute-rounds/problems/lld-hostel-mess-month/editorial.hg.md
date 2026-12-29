## Samasya

**Menu, vote, chhutti aur bill aise chalao ki der se aaya badlaav bhi sahi bill de.**

```text
Input               Output
13                  yes
mess 10 3           yes
dish dosa 40        yes
dish poha 30        yes
join asha full 0    yes
join ravi less 25   yes
menu 1 dosa         ok
vote asha 2 poha    poha
leave ravi 2 4      2
close 2             1
night               1:dosa:40 2:poha:30
night               30
sheet asha
bill ravi
```

Din 2 par Ravi chhutti par hai, isliye wo sirf din 1 ke dosa ka paisa deta hai. 40 mein se ek chauthai kam, yaani 30.

## Samasya samjho

- Khatm hua din ek fact hai: din, dish aur daam phir kabhi nahi badalte.
- Chhutti abhi bhi badal sakti hai, aur uske saath beete dinon ka bill bhi.
- `Plan` daam ko cost mein badalta hai. Mess kabhi nahi poochta ki plan kaun sa hai.

> **Note:** Asli round mein poochho ki beech mein kati chhutti ka kya hota hai. Wahi ek jawab classes ki shakal tay karta hai.

## Hal tak pahuncho

### Example 1: ek chhutti jo jaldi khatm hui

Least 2 hai. Meena din 3 se din 6 tak chhutti leti hai aur din 4 par laut aati hai. Ek din bacha, isliye chhutti hat jaati hai. Din 3 ka daam 50 tha, ab wo uski sheet par hai.

**Kyun ye example?** Ye beete hue ko badalta hai, aur chalta total yahin tootta hai.

### Brute force

Har raat total mein jodo. Ye tez hai, aur tab tak sahi hai jab tak chhutti cancel na ho. Phir marammat ka code chahiye jo chhoote din aur unke purane daam dhoondhe.

### Optimal

`Member` apna pehla din aur chhuttiyan rakhta hai aur ek sawaal ka jawab deta hai, `eats(day)`. `Mess` ke paas menu, vote aur khatm dinon ki list hai. Plates, gine jaane wale vote, sheet aur bill sab `eats` poochte hain. Chhutti kaatne par ek list badalti hai, aur har jawab apne aap theek hota hai.

```text
  Mess ---------> days served: (day, dish, price)
   |  addDish, setMenu, vote, closeVote
   |  applyLeave, comeBack, endDay, sheet, bill
   | 1
   | 0..*                      «interface»
  Member ----------------------> Plan
   since, leaves               cost(price)
   eats(day), cutLeave(today)    ^   ^   ^
                                 |   |   |
                          the program's plans
```

## Code likho

Ek `Mess` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(d · l) for a sheet hai aur extra space O(d + s) hai.

Aam galti: Khatm din ki sirf dish rakhna aur daam baad mein dekhna. Tab naya daam purane bill badal deta hai. Daam ko us din ke record mein copy karo.

**Jo hua wo rakho, aur uska matlab poochhne par nikalo.**
