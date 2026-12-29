## Samasya

**Ek chhoti rule language ko objects mein padho, bahar se aaye helpers aur errors ki sahi place ke saath.**

```text
Input                                               Output
8                                                   ok
helper a max max                                    12 variable
set age 20                                          1
rule adult a age > 17 and max ( age , 3 ) < limit   3 unexpected
value adult                                         none
set limit 21
value adult
rule bad a age > > 3
value bad
```

`limit` 12va word hai aur set nahi hai, isliye pehli value wahan error hai. `set limit 21` ke baad dono sides sach hain, aur jawab 1 hai.

## Samasya samjho

- Padhna aur nikalna do alag waqt hain, aur dono ki apni errors hain.
- Levels sirf words ki ek table hain. Ek hi method sabko padhta hai.
- `RuleBook` helpers rakhti hai; rule apne kaam ke helper objects rakhta hai, unke naam nahi.

> **Note:** Tree Interpreter pattern hai; use banane wala reader apni alag class hai.

## Hal tak pahuncho

### Example 1: hostel ke gate ka rule

`late < 2 or pass` lo, jahan `late` 1 hai. `or` wala method neeche ke level se poochta hai, jo `late < 2` deta hai. Phir `or` word aur place 5 par `pass` aate hain. Left side 1 hai, isliye `pass` ko dekha hi nahi jaata, set ho ya na ho.

**Kyun ye example?** Isse levels ka kram bhi dikhta hai aur chhodi hui side bhi.

### Brute force

Har value par text phir se padho. Tab form ki errors use mein hi dikhti hain, aur helper badalne se wo rules bhi badal jaate hain jo pehle maane ja chuke the.

### Optimal

`WordReader` ek text ke liye jeeta hai aur position rakhta hai, isliye error ki place hamesha paas hoti hai. Wo `Number`, `Variable`, `Call`, `And`, `Or` aur `Sum` banata hai. `And` aur `Or` `Sum` se alag classes hain, kyunki sirf wahi ek side chhod sakte hain. Naye helper ke liye inme se kisi mein kuch nahi badalta.

```text
  RuleBook ------- has 0..* ---------> «interface» Helper
  addHelper, read                      inputs(), answer(values)
     |                                          ^
     | makes one for each text                  | one
     v                                          |
  WordReader ---- makes ---> «interface» Rule   |
  words, at, helpers         value(variables)   |
                              ^   ^   ^   ^     |
            +-----------------+   |   |   +-----|--------+
            |           +---------+   |         |        |
         Number      Variable       Call -------+   And, Or, Sum
                     name, place    0..* values     left, right
```

## Code likho

Ek `RuleBook` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(words) to read, O(parts) for a value hai aur extra space O(parts) hai.

Aam galti: Sign dekhne se pehle dono sides nikal lena. `known and limit > 3` jaisa rule apni right side ko bachane ke liye likha jaata hai, aur wo bachav chala jaata hai.

**Jo padhte waqt pata chal sakta hai use wahin pakdo, aur jo nahi, uski place yaad rakho.**
