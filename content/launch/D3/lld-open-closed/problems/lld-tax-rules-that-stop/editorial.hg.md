## Samasya

**Lagne wale rules ke tax jodo, aur pehle aise rule par ruko jo lagta bhi hai aur rokta bhi hai.**

```text
Input                    Output
7                        yes
percent - vat food 10    yes
percent - green food 3   11
tax food 90              yes
free vat small 50        0
tax food 40              small
trail food 40            vat green
trail food 50
```

Do rule 90 rupaye par 9 aur 2 dete hain. `small` aage rakhne ke baad 40 rupaye wahin tax 0 par rukte hain, aur 50 rupaye usse aage nikal jaate hain.

## Samasya samjho

- Rule chaar chhote sawaalon ka jawab deta hai. Engine ko aur kuch jaanna nahi hai.
- `stops` tabhi ginta hai jab `applies` ne haan kaha ho.
- List ke order ka matlab hai, isliye ek rule ko doosre se pehle rakhne ka tareeka diya hai.

> **Note:** Engine band hai: chaal khatam karne wala rule koi khaas case nahi, bas ek aur jawab hai.

## Hal tak pahuncho

### Example 1: ek phone par teen rules

List hai `cess` 20 bina stop, `luxury` 50 stop ke saath, `road` 5. Jis amount par teeno lagte hain, us par engine 20 leta hai, 50 leta hai, stop dekhta hai aur 70 deta hai. `road` se kabhi poochha nahi jaata.

**Kyun ye example?** Rokne wala rule apna hissa deta hai, sirf baad wale chhoot-te hain.

### Brute force

Ek ke andar ek `if` likho jisme jaldi return hon. Har naye rule ko unke beech apni jagah dhoondni padti hai, `trail` ke liye usi order ki ek copy chahiye, aur dono copies alag hone lagti hain.

### Optimal

Ek private chaal likho jo ginne wale rules deti hai. `taxOn` unke tax jodta hai, `trail` unke naam leta hai, isliye dono hamesha ek hi baat kehte hain. Chaal `applies` poochti hai, rule leti hai, `stops` poochti hai, aur turant loop chhod deti hai. Jodne ke dono tareeke ek hi method se guzarte hain jo pehle naam jaanchta hai.

```text
           «interface»
             TaxRule <------------------ TaxEngine
      name, applies, tax,   0..*, in     addRule, addRuleBefore
      stops                 order        taxOn, trail
        ^        ^      ^
        |        |      |
  PercentTax FreeBelow Cess (the program's)
```

## Code likho

Ek `TaxEngine` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(r) for a question hai aur extra space O(r) hai.

Aam galti: Class dekhkar tay karna ki rule rokta hai, ya `applies` se pehle `stops` poochna. Tab baahar ka rokne wala rule rokta nahi, ya jis rule ka koi matlab nahi wo sab khatam kar deta hai.

**Aakhri baat rule khud kahe, engine bas sune.**
