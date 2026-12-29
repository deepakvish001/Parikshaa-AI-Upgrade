## Samasya

**Drawing ke text ko aise steps mein padho jinhe koi bhi turtle jitni baar chahe chala sake.**

```text
Input                                      Output
4                                          f3 r f3 r f3 r f3 r
read square repeat 4 { forward 3 right }   -1 2 W
log square
read hook forward 2 left forward 1
go hook
```

`square` 4 rounds mein se har ek mein forward 3 aur right call karta hai. `hook` 2 upar jaata hai, left mudta hai aur west ki taraf 1 chalta hai.

## Samasya samjho

- Text ek hi baar padha jaata hai. Bachta hai steps ka tree, jisme `Sequence` aur `Repeat` shaakhaayein hain.
- Step kabhi turtle nahi rakhta. Turtle har `run` ke saath aata hai, isliye chalne ya likhne ke liye steps mein kuch nahi badalta.
- `Repeat` sirf itna jaanta hai ki uski body ek `Step` hai, isliye program ka `Hop` bhi fit ho jaata hai.

> **Note:** Language ka har niyam ek class hai. Ye Composite ke upar bana Interpreter pattern hai.

## Hal tak pahuncho

### Example 1: chhoti si seedhi

`repeat 2 { forward 1 repeat 3 { left } }` mein reader ko bahar wala `repeat` milta hai, wo uska andar usi method se padhta hai, aur wahan andar wala milta hai. Pehla `}` andar ki list khatam karta hai, doosra bahar ki. Ek run mein 2 baar 4 calls hote hain, kul 8.

**Kyun ye example?** Do brackets se dikhta hai ki padhne wala method khud ko kyun call karta hai.

### Brute force

Padhte waqt hi saari moves likh do. Repeat ke andar repeat se list badhti jaati hai, aur jo step text nahi hai, jaise `Hop`, wo usme nahi aa sakta.

### Optimal

Har tarah ke step ki ek class banao aur ek class steps ki list ki. Padhne wala method apne `}` par return karta hai, isliye andar wala `repeat` list mein bas ek aur step hai. `Repeat` ek number aur ek body rakhta hai, aur run mein tree ka kuch nahi badalta. Isiliye ek step kai turtles ke kaam aata hai.

```text
  TurtleReader --- makes ---> «interface» Step <------------+
  read(text)                   run(turtle)                  |
                               ^   ^    ^   ^               |
              +----------------+   |    |   +-------+       | steps,
              |            +-------+    |           |       | body
           Forward     Left, Right   Sequence     Repeat    |
              n                      steps 0..*   times     |
                                        |           |       |
                                        +-----------+-------+
  Step ---- calls ---> «interface» Turtle: forward, left, right
```

## Code likho

Ek `TurtleReader` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(calls) for a run hai aur extra space O(length of the text) hai.

Aam galti: `run` ke andar `times` field ko ghatana. Pehla run sahi hai, doosre ko 0 milta hai.

**Tree batata hai kya karna hai; run mein jo hota hai wo run ka apna hai.**
