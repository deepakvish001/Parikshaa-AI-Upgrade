## Samasya

**Table se players aise padho ki ek record hamesha ek hi object ho.**

```text
Input           Output
8               5
put p1 reds 5   1
put p2 reds 7   p1:5 p2:7
show p1         8
reads           10
team reds       1
add p1 3
add p1 2
reads
```

Pehle sawaal se p1 load hota hai. Dono `add` usi object par kaam karte hain, 5 + 3 + 2 = 10, aur kul ek read hota hai.

## Samasya samjho

- Dono finders ek hi record ke do darwaze hain. Agar sirf ek map mein dekhe to judwaan ban jaate hain.
- Table object se nayi ho sakti hai, par object mein aisa kaam ho sakta hai jo abhi likha nahi gaya. Isliye loaded wala upar hai.
- `forget` se program kehta hai: naye sire se padho.

> **Note:** Isi ko identity map kehte hain: baayi taraf id, daayi taraf wo ek zinda object.

## Hal tak pahuncho

### Example 1: ek captain aur ek scorer

Captain id se player k4 leta hai aur uske 10 points mein 6 jodta hai. Scorer team ki list leta hai. Table abhi bhi 10 wali row deti hai. Map mein k4 pehle se hai, isliye scorer ko 16 dikhta hai, captain wale object par.

**Kyun ye example?** Purani row doosre darwaze se aati hai, aur judwaan wahin paida hote hain.

### Brute force

Har row se naya player banao. Memory nahi lagti, par captain ke 6 points ek object mein hain aur scorer doosre ko dekh raha hai.

### Optimal

id se player ka map rakho aur har row ko ek private method `playerOf` se guzaaro. Wo jaana hua object bina chhue deta hai, ya naya banakar rakhta hai. `byId` pehle map mein dekhta hai aur read bachata hai. Map object ka hai, class ka nahi, isliye do repositories alag rehti hain.

```text
  PlayerRepository ------------> «interface» PlayerTable
  byId, ofTeam, forget           rowById, rowsOfTeam
      |                               |
      | id -> one object              | gives
      v  0..*                         v
    Player                          Row
    id, team, points                id, team, points
      ^
      |  the same object for everybody who asks
   The program
```

## Code likho

Ek `PlayerRepository` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for byId, O(t) for a team of t players hai aur extra space O(n) for n loaded players hai.

Aam galti: Har nayi row se loaded object ko taaza karna. Madad jaisa lagta hai, par wo badlaav mita deta hai jo kisi ne save nahi kiye.

**Ek record, ek object, aur use banane ki ek hi jagah.**
