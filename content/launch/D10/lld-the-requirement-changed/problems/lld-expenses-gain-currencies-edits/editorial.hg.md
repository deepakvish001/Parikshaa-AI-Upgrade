## Samasya

**Kharche aur rates baad mein badalne do, aur phir bhi kisi bhi din ke sahi balances do.**

```text
Input                                       Output
9                                           yes
book plain 3 asha ben chitra                yes
rate usd 1 80                               60 -30 -30
add lunch 2 asha 90 inr 3 asha ben chitra   60 170 -230
add cab 3 ben 5 usd 2 ben chitra            yes
balances 2                                  60 290 -350
balances 3                                  5 4
edit cab 3 4 1 chitra
balances 3
history cab
```

Cab 5 dollar ki hai, rate 80, yaani 400. Edit ke baad 320 aur ek hi sharer, isliye Chitra -230 se -350 par jaati hai.

## Samasya samjho

- Purani book sirf jod rakhti thi. Jod nahi bata sakta ki kaunsa hissa kis kharche se aaya.
- Amounts kabhi mitaye nahi jaate, isliye `history` wahi list hai jo pehle se maujood hai.
- `rates` bahar se diya jaata hai. Book usse poochti hai, class kabhi nahi dekhti.

> **Note:** Rate kharche ke din ka hota hai, sawaal ke din ka nahi.

## Hal tak pahuncho

### Example 1: hostel ki ek trip

Dev din 2 ko apne aur Esha ke liye 3 dollar deta hai, rate 50: 150, yaani 75 har ek ke. Din 6 ko din 2 ka rate sudhar kar 60 hota hai. Agla sawaal 180 aur 90 har ek ke deta hai, bina kisi aur kadam ke.

**Kyun ye example?** Sudhaar kisi kharche ko nahi chhoota, phir bhi balances ko badalna hai.

### Brute force

Chalte jod rakho aur har edit se pehle purana batwara ulta karo. Edit ka ek ulta kadam, remove ka ek, rate ka ek, aur pehle ke din ka jawab phir bhi nahi.

### Optimal

`Expense` apna din, amounts aur sharers rakhta hai aur khud ko baantna jaanta hai. `RateTable` sirf rates jaanti hai. `ExpenseBook` dekhti hai kya allowed hai aur ginne wale kharchon par jaati hai. Har naye niyam ka ek ghar hai, aur kuch do jagah nahi rakha.

```text
  ExpenseBook ----------------> «interface» Rates
  add, edit, remove             rateOn(currency, day)
  balances, history                 ^          ^
      |                             |          |
      | owns 0..*               RateTable   FeeRates
      v                         setRate     (the program's)
  Expense
  day, payer, currency, sharers, amounts
```

## Code likho

Ek `ExpenseBook` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(e · (n + r)) for `balances` hai aur extra space O(e · n) hai.

Aam galti: `add` ke andar hi amount ko rupayon mein badal dena. Tab tak sahi lagta hai jab tak us din ka rate na sudhre ya kharcha doosre din par na jaaye.

**Jo hua use rakho, aur jo usse nikalta hai use nikalo.**
