## Samasya

**Copies do, har title ki line sahi rakho, aur bahar se mile niyam se fine lo.**

```text
Input                       Output
9                           ok
open main 10 2 daily 2 15   1
copies main maths 1         6
borrow main asha maths 1    owes
hold main ravi maths        ok
back main asha maths 14     0
borrow main asha maths 14   none
borrow main ravi maths 14
pay main asha 10
borrow main asha maths 15
```

Aakhri din 11 hai, isliye din 14 matlab 3 din late, aur fine 6. Lauti hui copy Ravi ke liye rakhi jaati hai. Asha 6 ke udhaar par 10 deti hai aur `0` paati hai, phir `none`.

## Samasya samjho

- Copy teen mein se ek jagah hoti hai: kisi ke paas, kisi member ke liye rakhi hui, ya shelf par.
- Jab copy shelf par ho, line hamesha khaali hoti hai.
- Late din ginna library ka kaam hai, unka daam policy ka.

> **Note:** Jo list tum bahar dete ho wo khula darwaza hai, jab tak wo copy na ho.

## Hal tak pahuncho

### Example 1: ek atlas aur teen bachche

John ke paas iklauta atlas hai. Asha jagah 1 par hai, Farah jagah 2 par. John lautata hai, to wo Asha ke liye rakha jaata hai. Wo chhod deti hai, to Farah ke liye rakha jaata hai. Shelf poore samay 0 rehti hai.

**Kyun ye example?** Doosra kadam wahi hai jo aasani se bhool jaata hai.

### Brute force

`Library` mein har baat ki ek dictionary rakho. Phir `addCopies`, `giveBack` aur `dropHold` teeno tay karte hain ki copy kise mile, aur teeno mein se ek line ko bhool jaayega.

### Optimal

Chhoti class `Title` shelf, rakhi copies ke members aur line rakhti hai, aur har khaali hui copy uske ek method se guzarti hai. `Library` loans aur udhaar rakhti hai aur `borrow` ki jaanch kram mein karti hai. Di hui policy se wo sirf late book par poochti hai.

```text
   «interface»
   FinePolicy <---------- Library ------------> Title  (one a name)
  fine(daysLate)   asks   loans, debts   0..*   shelf, kept, line
    ^       ^             borrow, hold          arrive, giveTo,
    |       |             giveBack, pay         join, leave
 DailyFine  the program's own
```

## Code likho

Ek `Library` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(w) for a call hai aur extra space O(copies + w) hai.

Aam galti: Rakhi hui copy chhodne par seedhe shelf ki ginti badha dena. Desk par agla aadmi use le jaata hai, aur jo sabse lamba ruka use kuch nahi milta.

**Jab teen raaste ek hi ghatna par pahunchein, us ghatna ko ek method do.**
