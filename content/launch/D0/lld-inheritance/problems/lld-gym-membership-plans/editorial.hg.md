## Samasya

**Teen tarah ke plan aise likho ki sirf daam teen baar likhna pade.**

```text
Input              Output
6                  gold 3 1500
plain gold 500     300
student asha 301   4800
describe gold 3
price asha 2
yearly ravi 400
price ravi 14
```

`gold` 3 mahino ke liye har mahina 500 deta hai. `asha` 2 mahino ke liye 150, aur `ravi` 14 mahino ke liye 12 fees.

## Samasya samjho

- `monthlyFee()` bina chhoot wali fee hai, student ke liye bhi.
- Plan banne ke baad fee badal sakti hai.
- `describe` children se bhi poochha jaata hai, aur unka daam dikhana hai.

> **Note:** Ye inheritance ka sahi istemal hai: child har tarah se ek plan hai, bas ek jawab uska apna hai.

## Hal tak pahuncho

### Example 1: 90 wala student plan

`describe(2)` `Plan` mein milta hai. Wo object par `price(2)` call karta hai, jo `StudentPlan` hai, isliye 45 guna 2 nikalta hai aur text 90 par khatam hota hai. `setMonthlyFee(60)` ke baad wahi call 60 par khatam hoti hai.

**Kyun ye example?** Ek hi `describe` us class ke liye bhi sahi text deta hai jisne use kabhi likha nahi.

### Brute force

Teen poori classes likho. Har ek mein naam, fee, setter aur `describe`. Jis din text badlega, teen jagah badalna hoga, aur ek chhoot jaayegi.

### Optimal

Naam, fee aur `describe` ko `Plan` mein rakho. Child `Plan` ko extend karke `price` badalta hai, aur fee har baar parent se maangta hai. `describe` object par `price` call karta hai, isliye child ka apna jawab lagta hai, program ke `TrialPlan` ka bhi.

```text
                      Plan
        monthlyFee, setMonthlyFee, price
             describe (calls price)
          ^            ^             ^
          |            |             |
     StudentPlan   YearlyPlan   TrialPlan
        price        price      price (the program's)
```

## Code likho

Ek `Plan` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for a call hai aur extra space O(1) for a plan hai.

Aam galti: `describe` ke andar fee guna months phir se nikalna, ya aadhi fee constructor mein rakh lena. Pehla child ko bhool jaata hai, doosra fee ke badlaav ko.

**Jo ek jaisa hai wo parent kahe, aur child sirf wo kahe jo alag hai.**
