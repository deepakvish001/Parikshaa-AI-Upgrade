## Samasya

**Rule ne jo fact nikaala use rakho, aur theek tab hatao jab uski use ki hui koi cheez badal jaaye.**

```text
Input                         Output
8                             1 safe farmer worth
give land 3                   43 -
give income 40                1 -
least farmer land 2
sum worth 2 land income
alltrue safe 2 farmer worth
get safe
get worth
get safe
```

Pehla sawaal teen kaam shuru karta hai, `safe`, `farmer` aur `worth`. Agle do ko jawab book mein hi mil jaata hai.

## Samasya samjho

- Rules book ko call karte hain, ek doosre ko kabhi nahi. Isliye book har use dekhti hai.
- Rule kya use karta hai, ye har baar alag ho sakta hai, kyunki `pick` aur `AllTrue` sab kuch nahi poochte.
- Anjaan naam bhi use maana jaata hai: aaj wo 0 hai aur kal diya ja sakta hai.

> **Note:** Der se nikaalna aur jawab rakh lena, ise cache ke saath lazy evaluation kehte hain.

## Hal tak pahuncho

### Example 1: fact jo pehle se pata tha

`base` akela poochha gaya tha aur pata hai. Phir `top` kaam karta hai aur use poochta hai. Kaam kuch nahi karna, par use phir bhi likha jaata hai. `land` badalne par `base` hatta hai, aur usi note se `top` bhi.

**Kyun ye example?** Agar sirf naya kaam likhte, to `top` hamesha purana number deta rehta.

### Brute force

Har sawaal par sab kuch nikaalo. Tab saajha fact har us raaste ke liye ek baar nikalta hai jo us tak jaata hai, aur facts ke upar facts hon to ye raaste har kadam par dugne hote hain.

### Optimal

Jo facts kaam mein hain unka stack rakho. `get` mein stack ka sabse upar wala hi poochne wala hai; use dono taraf se likho. Diya hua number badle to users ki taraf upar jao: jawab bhoolo, purane use hatao, aage badho. Rules mein isme se kuch nahi hai, isliye naye rules muft mein aate hain.

```text
                 name -> rule  0..*
     FactBook  -------------------------->  «interface»
     give(name, value)                          Rule
     define(name, rule)  <------------------ work(book)
     get(name)              asks for facts   ^       ^
        |                                    |       |
        | keeps                          AllTrue   sum, least,
        v                                          pick (the
     given numbers, known answers,                 program's)
     who used what, who works now
```

## Code likho

Ek `FactBook` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for a known fact, O(u) to work out or drop u uses hai aur extra space O(u) hai.

Aam galti: Har badlav par poori book khaali kar dena. Numbers sahi hain, par dheeme rules us customer ke liye bhi phir chalte hain jiska kuch badla hi nahi.

**Jawab ko uski list ke saath rakho ki wo kisse bana tha.**
