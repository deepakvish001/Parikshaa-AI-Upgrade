## Samasya

**Password mein jo bhi galat hai sab batao, aur har page ka length ka niyam alag ho.**

```text
Input                Output
3                    yes
page login 6         short no-digit
good login river42
check login ab
```

`river42` koi rule nahi todta. `ab` 6 characters se kam hai aur usme digit nahi, isliye list mein do words hain.

## Samasya samjho

- Program chalte waqt dono rules nahi badalte. Page ke hisaab se sirf least length alag hai.
- Wo number object ka hai, class ka kabhi nahi.
- Har call par nayi list ka matlab hai ki caller uske saath jo chahe kare.

> **Note:** Engine ka idea galat nahi tha. Wo ek aise sawaal ka jawab tha jo kisi ne poochha hi nahi.

## Hal tak pahuncho

### Example 1: ek school ka page aur ek office ka page

`school` ko 3 characters chahiye aur `office` ko 5. `a1b` par school ka jawab `-` hai aur office ka `short`. `abcd` par school ka jawab `no-digit` hai aur office ka `short no-digit`.

**Kyun ye example?** Ek hi password ko do jawab milte hain, aur ye tabhi chalta hai jab har checker apna number khud rakhe.

### Brute force

Engine ko theek karo: har checker ko apni table do aur saari failures jodo. Jawab sahi hain, par do conditions dhoondhne ke liye teen classes padhni padti hain.

### Optimal

Ek field aur do `if`, usi kram mein jisme words chahiye. `isGood` `problems` se uski list maangta hai, isliye rules sirf ek jagah likhe hain. Teesra rule matlab teesra `if`.

```text
  before:  PasswordChecker --> RuleEngine --> 0..* PasswordRule
                               (one shared table)

  after:   PasswordChecker
           least
           problems(password), isGood(password)
```

## Code likho

Ek `PasswordChecker` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m) for a password hai aur extra space O(1) hai.

Aam galti: Least length ya rules ki list ko static field mein rakhna. Ek page par sab sahi dikhta hai. Doosra page chupchaap pehle ko badal deta hai.

**Jo do rules hain wahi likho, aur engine tab banao jab dasva rule aaye.**
