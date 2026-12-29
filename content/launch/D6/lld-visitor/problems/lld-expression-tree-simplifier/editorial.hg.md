## Samasya

**Purane expression se badla hua expression banao, purane ko chhue bina.**

```text
Input          Output
8              (x*2) new
var x x        5 new
num zero 0     ((x+0)*2)
num two 2
add a x zero
mul b a two
simplify b
raise two 3
show b
```

0 wala sum `x` lauta deta hai. Product ko left side nayi dikhti hai aur use naya node milta hai; `b` pehle jaisa hi print hota hai.

## Samasya samjho

- Yahan `accept` expression return karta hai, isliye jawab khud upar tak pahunchta hai.
- Same ka matlab wahi object hai, wahi text nahi.
- Save kiya hissa kai expressions mein ho sakta hai, isliye node mein likhna un sabko badal dega.

> **Note:** Jo tree kabhi nahi badalta use bejhijhak share kar sakte hain. Compilers aur editors isi par chalte hain.

## Hal tak pahuncho

### Example 1: haath se ek product simplify karna

`((0+1)*x)` lo. Visitor pehle `(0+1)` mein jaata hai: do numbers hain, isliye `1` lautta hai. Phir `x` waisa hi lautta hai. Ab jaakar product apni sides dekhta hai: left mein 1 hai, isliye jawab `x` hai.

**Kyun ye example?** Visit se pehle koi side number 1 nahi thi. Pehle check karte to ye chhoot jaata.

### Brute force

Har visitor khud chale aur khud copy kare. Teen visitors wahi loop dohrate hain, aur bina badlaav wala expression bhi phir se banta hai.

### Optimal

`Rebuild` visit ko do hisson mein baantta hai: khud ko dono sides mein bhejo, phir jodo. Kuch na badla ho to jodne wala method purana node return karta hai. `Replace` sirf name ka visit likhta hai. `Simplify` sirf jodna likhta hai aur baaki ke liye base par lautta hai. `Raise`, jise tumne dekha nahi, ek method likhta hai aur phir bhi har number tak pahunchta hai, kyunki `Rebuild` khud ko aage bhejta hai.

```text
   Expr  accept(visitor): Expr ------> «interface» ExprVisitor
    ^      ^      ^      ^             visitNum, visitVar,
    |      |      |      |             visitAdd, visitMul
   Num    Var    Add    Mul                   ^
                  |      |                    |
              left, right: Expr            Rebuild
                                         ^    ^    ^
                                         |    |    |
                                  Replace Simplify Raise (the program's)
```

## Code likho

Ek `Rebuild` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) for a question hai aur extra space O(n) hai.

Aam galti: Jo node aaya usi ke `left` aur `right` badal dena. Print hua result sahi hai, aur nuksaan tab dikhta hai jab koi purana expression print kare.

**Kuch na badla ho to purana node lautao, badla ho to naya, aur purane mein kabhi mat likho.**
