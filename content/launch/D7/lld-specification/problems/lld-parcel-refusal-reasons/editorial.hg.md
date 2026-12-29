## Samasya

**Aise rules banao jo akele ya jude hue, mana karne ki reasons dein.**

```text
Input                        Output
8                            heavy
most light weight 20 heavy   small
most short length 100 long   -
every bus 2 light short
not big short small
parcel 25 80 500
check bus
check big
check short
```

Weight apni limit se zyada hai aur length nahi, isliye `bus` ki ek reason hai. `big` ko aisa parcel chahiye jise `short` mana kare, aur `short` ise le leta hai.

## Samasya samjho

- Khaali list hi ek akeli haan hai. Uske liye doosra method nahi chahiye.
- `Every` saare hisson se poochta hai, kyunki customer sab kuch ek saath sunna chahta hai.
- Lists dono taraf jaati hain, aur har taraf wala apni cheez badal sakta hai.

> **Note:** Ye ek specification hai jiska jawab true ya false se zyada batata hai.

## Hal tak pahuncho

### Example 1: do galtiyon wali chitthi

Board `closed` kehta hai, aur weight ka rule `heavy`. `Every` khaali list se shuru karta hai, `closed` jodta hai, phir `heavy`. Board par ab bhi ek hi word hai.

**Kyun ye example?** Agar hum board ki list mein jodte, to board par do words ho jaate, aur halki chitthi wale agle customer ko bhi `heavy` suna diya jaata.

### Brute force

Rules true ya false dein aur text ke liye doosra function likho. Ab har limit do jagah likhi hai, aur message dheere dheere rule se alag ho jaata hai.

### Optimal

Reasons hi return karo. Jodne walon ka ek kaam saajha hai: hisson par chalo aur har naya word ek nayi list mein jodo. `OneOf` pehle dekhta hai ki kisi hisse ke paas kehne ko kuch nahi tha. `Not` ko reason bahar se chahiye, kyunki jo hissa parcel le leta hai uske paas words nahi hote.

```text
               «interface»
                  Rule  <--------------------+
           reasons(parcel): words            |
      ^       ^       ^       ^       ^      | parts
      |       |       |       |       |      |
   AtMost   Every   OneOf    Not   Notice    |
  field,      |       |       |  (program's  |
  limit,      +-------+-------+-- board) ----+
  reason       1..*    1..*    1 + reason
```

## Code likho

Ek `Every` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(r + w) for a check, w words in all hai aur extra space O(r + w) hai.

Aam galti: Pehle hisse ki list lekar baaki usme jod dena. Output ek baar sahi aata hai, aur us hisse ko baantne wale har rule ke liye galat.

**Jo list tumhe mili hai wo padhne ke liye hai; apna jawab apni list mein banao.**
