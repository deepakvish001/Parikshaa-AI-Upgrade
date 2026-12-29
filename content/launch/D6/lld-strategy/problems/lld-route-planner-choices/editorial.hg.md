## Samasya

**Ek planner ko apne routes mein se aise niyam se chunne do jo badla ja sake.**

```text
Input               Output
9                   added
add ring 40 25 0    added
add river 25 60 2   added
add metro 30 45 1   river
fastest             ring
best                ring
cheapest
best
fewest
best
```

Unhi teen routes par teen baar poochha gaya. Minutes par river jeetta hai, rupaye aur changes par ring. Sirf choice badli gayi.

## Samasya samjho

- `Planner` routes aur naam rakhta hai. Wo do routes ki tulna kabhi nahi karta.
- Har choice tulna ka ek tareeka jaanti hai, aur barabari ka niyam bhi usi ke saath hai.
- `best` poochhne par hi nikalta hai, kyunki routes aate jaate rehte hain.

> **Note:** Ye strategy pattern hai jisme sawaal poori list hai.

## Hal tak pahuncho

### Example 1: cricket ground ka raasta

Lane 12 minute leta hai aur 10 ka hai, bridge 8 leta hai aur 20 ka hai. Sabse tez bridge hai, sabse sasta lane. Ab bridge band ho gaya. Sabse tez lane hai, jabki choice ko kisi ne nahi chhua.

**Kyun ye example?** Band route dikhata hai ki jawab yaad karke nahi rakhna chahiye.

### Brute force

`Planner` mein "cheapest" jaisa word rakho aur `best` mein teen loop likho. Teen words ke liye sahi hai. Program ka `Within` object hai, word nahi, isliye wo andar aa hi nahi sakta.

### Optimal

Har niyam ko `pick` wali class do. `Planner` abhi ki choice rakhta hai, aur `best` routes ki nayi list bana kar use deta hai. Copy dono ke beech ki seema hai: planner ke andar routes surakshit hain, bahar choice jaise chahe kaate aur sort kare. Naye niyam kahin se bhi aa sakte hain, aur `Planner` phir kabhi nahi kholna padta.

```text
   Planner --------------------> «interface»
   addRoute, closeRoute,    1    RouteChoice
   setChoice, best               pick(routes)
      |                         ^   ^   ^   ^
      | 0..*                    |   |   |   |
      v                   Fastest   |   |   Within
   Route                     Cheapest   |   (the program's)
   name, minutes,             FewestChanges
   rupees, changes
```

## Code likho

Ek `Planner` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(r) for a question hai aur extra space O(r) hai.

Aam galti: Planner ki apni list de dena. Tumhari teen choices ke saath sab theek hai, kyunki wo sirf dekhti hain. Jo pehli choice apni list saaf karegi, wo khule routes ko band kar degi.

**Kisi aur ke code ko copy do, aur usse tabhi poocho jab jawab chahiye.**
