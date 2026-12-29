## Samasya

**Text ki lines ko rules banao aur ticket ke liye pehla fit hone wala rule dhoondho.**

```text
Input                                       Output
8                                           added
op least atleast                            added
op is equal                                 added
load rest 1 asha                            manager
load vip 50 manager plan is 3 age least 2   ravi
load old 20 ravi age least 5                asha
ask plan 3 age 7
ask plan 1 age 7
ask plan 3 age 1
```

Pehle 50 wale `vip` se poochha jaata hai, phir 20 wale `old` se, phir 1 wale `rest` se. Har ticket inme se pehle fit hone wale ko jaata hai.

## Samasya samjho

- Operators ke words bhi data hain: table unhe bahar se seekhti hai.
- Mana karna badalne se pehle aata hai. Pehle line ant tak padhi jaati hai, tabhi table ko chhua jaata hai.
- Barabar priority ko bhi kram chahiye, aur wo load hone ka kram hai.

> **Note:** Rules table ek chhoti si language hai. `load` uska reader hai aur rule objects wo hain jo reader ne samjha.

## Hal tak pahuncho

### Example 1: ek hi priority wale do rules

`x` aur `y` dono ki priority 5 hai, `x` pehle aaya. List x, y hai. Ab `x` phir load hota hai: purana hat jaata hai, naya 5 ya zyada wale saare rules ke peeche jaata hai. List y, x hai.

**Kyun ye example?** Ek hi list dono kram rakhti hai, isliye `decide` ko kuch compare hi nahi karna padta.

### Brute force

Text rakho aur har ticket par phir se split karo, har operator word ke `if` ke saath. Spelling ki galti tabhi dikhti hai jab ticket aata hai, aur naye operator ke liye table kholni padti hai.

### Optimal

`Condition` ke paas operator ka object ho, rule ke paas uski shartein, aur table ke paas priority se rakhe rules. Har class ke badalne ki ek hi wajah hai: line ka form, shart ka matlab, chunaav.

```text
   text line
       |  load
       v
   RuleTable ---------> LoadedRule ----------> Condition
   addOperator   0..*   name, priority   0..*  field, number
   load                 person                     |
   decide               fits(ticket)               | 1
       |                                           v
       |  word -> object                      «interface»
       +------------------------------------>  Operator
                                         holds(value, number)
                                     ^ (the program's kinds)
```

## Code likho

Ek `RuleTable` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(r · c) for a ticket, O(r + c) for a line hai aur extra space O(r · c) hai.

Aam galti: Operator ki jagah uska word rakhna. Sab ek jaisa dikhta hai jab tak koi word ko naya matlab nahi deta, aur tab purane rules chupchaap badal jaate hain.

**Text ko border par ek baar padho, aur andar objects se kaam karo.**
