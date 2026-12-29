## Samasya

**Kaun kiska denadaar hai ye rakho, aur kharcha baantne ka tareeka khula chhodo.**

```text
Input                                   Output
8                                       yes
member asha                             yes
member ravi                             yes
member meena                            yes
equal same                              66
spend asha 100 same 3 asha ravi meena   -33
balance asha                            33
balance ravi
owes ravi asha
```

Teen logon mein 100 ke hisse 34, 33 aur 33 hain. Asha ne 100 diye aur uska hissa 34 hai, isliye wo 66 aage hai. Ravi ka hissa, 33, uska udhaar hai.

## Samasya samjho

- Split ko baantna aata hai. Use naam aur udhaar nahi pata.
- Book ko naam aur udhaar pata hain. Split kaise sochta hai, ye use nahi pata.
- Saare members ke balance ka jod hamesha 0 hota hai. Apne code ko jaanchne ka ye achha tareeka hai.

> **Note:** Book kisi split par bharosa nahi karti. Hisson ki ginti aur unka jod wo khud jaanchti hai, apni classes ka bhi.

## Hal tak pahuncho

### Example 1: ek din ke trip par teen dost

Tara apne aur Om ke liye 50 deti hai, barabar hisson mein: 25 har ek, aur Om par 25 hain. Om unhi do ke liye 31 deta hai: Tara ke 16, uske apne 15. Ab Om par 25 − 16 = 9 hain.

**Kyun ye example?** Dono taraf ke udhaar alag rakhe jaate hain, aur sirf sawaal unhe aapas mein kaatta hai.

### Brute force

`addExpense` mein equal, exact aur percent ke liye `if` daalo. Teen tareekon par chalta hai. Chauthe ke liye book phir kholni padegi, aur program ka `FixedSplit` kabhi samajh nahi aata.

### Optimal

Har tareeke ko `shares` ke peeche apni class do. `addExpense` pehle members jaanchta hai, phir hisse maangta hai, phir unhe jaanchta hai. Uske baad hi kuch badalta hai, isliye mana kiya hua kharcha koi nishaan nahi chhodta. Ek map har member ka balance rakhta hai, doosra har jode ka udhaar. Split mili hui list ki copy rakhta hai, kyunki caller use aage bhi istemal karta hai.

```text
      «interface»
         Split  <------------ ExpenseBook
  shares(total, count)  uses  addMember, addExpense
    ^     ^     ^     ^       balance, owes
    |     |     |     |         |
  Equal Exact Percent |         +-- balance of each member
  Split Split Split   |         +-- debt of each pair (from, to)
                 FixedSplit
               (the program's)
```

## Code likho

Ek `ExpenseBook` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k) for an expense, O(1) for a question hai aur extra space O(m²) for m members hai.

Aam galti: Jaanch poori hone se pehle balance badalna. Aakhri naam anjaan ho ya jod galat ho to aadha kharcha book mein reh jaata hai.

**Baantne ka kaam doosron ko do, par likhne se pehle jod jaancho.**
