## Samasya

**Player ko zyada se zyada ek team mein rakho, aur use jaane ya akele rehne do.**

```text
Input             Output
12                yes
player asha       yes
player bina       3
team lions 2      yes
team kites 2      kites
score asha 3      bina
sign lions asha   3
sign lions bina
goals lions
sign kites asha
where asha
players lions
goals kites
```

Asha `kites` ke liye sign karti hai, isliye `lions` chhod deti hai. Team ke goals unhi players ke hain jo abhi usme hain.

## Samasya samjho

- Team ke paas players hain, par usne unhe banaya nahi. Team khatam ho to bhi wo rehte hain.
- Link ke do sire hain, aur dono ko hamesha ek hi baat kehni chahiye.
- Goals player ki baat hain. Team unhe sirf jodti hai.

> **Note:** Ye do-tarfa link wala aggregation hai.

## Hal tak pahuncho

### Example 1: gali cricket ki ek shaam

`red` mein ek jagah hai aur Ravi usme hai, `blue` mein ek jagah hai aur wo khaali hai. Ravi `blue` ke liye sign karta hai: `red` use release karti hai, `blue` leti hai. Phir Om `blue` ke liye sign karta hai: wo bhari hai, isliye Om jaisa tha waisa rehta hai.

**Kyun ye example?** Isme ek move chalta hai aur ek mana hota hai.

### Brute force

Lists sirf teams mein rakho. Player ki team jaanne ke liye saari teams mein dhoondhna padega, aur har team ko baaki sab ka pata hona chahiye.

### Optimal

`Player` ek team rakhta hai, `Team` ek list. Link sirf `sign` aur `release` badalte hain, aur dono sire saath badalte hain. `sign` pehle mana karne ki wajah dekhta hai, phir purani team ka `release` call karta hai. Isliye koi aur code is jodi ko tod nahi sakta.

```text
        0..1                       0..*
  Team <>------------------------- Player
  places                           goals
  sign, release, disband           score, goals
  players, goals                   team

  The link has two ends. sign and release
  change both; a player outlives his team.
```

## Code likho

Ek `Team` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(p) for a signing hai aur extra space O(p) hai.

Aam galti: Khaali jagah dekhne se pehle player ko purani team se nikaalna, ya `disband` mein list khaali karke players ko bhool jaana. Tab dono sire alag kahani sunate hain.

**Link ke do sire hon to saari jaanch ke baad dono ko ek hi jagah badlo.**
