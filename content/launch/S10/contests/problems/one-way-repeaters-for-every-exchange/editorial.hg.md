## Samasya

**Har tower ko exchange maankar batao ki tree cover karne ke liye kam se kam kitne one-way repeaters chahiye.**

```text
Input   Output
5 1     2 1 2 1 2
1 2
2 3
3 4
4 5
```

5 towers ki line aur reach 1 me tower 2 ka exchange 1, 2 aur 3 cover karta hai, aur ek repeater kaam poora kar deta hai. Sire par ya beech me do repeaters chahiye.

## Samasya samjho

- Coverage sirf exchange se door ki taraf jaata hai, to tree me parents aur children hote hain.
- Repeater apna tower aur apne neeche ke `R` levels cover karta hai.
- Exchange badalne se jawab badalta hai, aur saare `n` jawab maange gaye hain.

> **Note:** Exchange free hai. Wo gina nahi jaata.

## Hal tak pahuncho

### Example 1: ek lambi aur ek chhoti branch

`R` = 2 lo, aur exchange ke neeche length 3 aur 1 ki branches. Lambi branch ka door wala sira intezaar karta hai. Ek link upar wo 1 neeche hai, phir 2 neeche, to repeater wahan lagta hai, us branch ke pehle tower par. Chhoti branch exchange se cover hai. Jawab 1 hai.

**Kyun ye example?** Isse dikhta hai ki repeater utna upar lagta hai jahan se wo sabse gehre intezaar karte tower tak pahunch sake.

### Brute force

Har tower se neeche se upar wala pass dobara chalao. 60000 towers par ye karib 3.6 billion steps hain.

### Optimal

Ek root fix karo. Har tower par `placed` (subtree ke repeaters) aur `first` (sabse gehre intezaar karte tower ki doori) rakho. Jis child ka `first = R` hai use apna repeater chahiye: ek jodo aur koi depth upar mat bhejo. Warna wo `first + 1` bhejta hai. `second`, yaani agli sabse badi bheji hui depth, bhi rakho. Phir root se neeche chalo. Exchange `u` se child par le jaane ke liye child ka diya hua hatao: uski ginti, aur uski depth (child ne `first` diya tha to `second` lo). `u` ka baaki hissa ab child ka child hai, to use usi niyam se jodo.

## Code likho

Input padho, `repeaterCounts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:one-way-repeaters-for-every-ex-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: sirf sabse badi depth rakhna, jisse child ki apni branch upar se uske paas wapas aa jaati hai.

**Jab tree ka jawab har root ke liye chahiye, to itna store karo ki koi bhi ek neighbour hataya ja sake.**
