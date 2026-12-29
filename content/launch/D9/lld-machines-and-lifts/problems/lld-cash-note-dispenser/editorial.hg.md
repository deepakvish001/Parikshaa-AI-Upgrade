## Samasya

**Gine hue notes se theek amount do, aur failure par block ke siwa kuch na badle.**

```text
Input              Output
12                 4
new 10 2000 3000   10
load 500 4         paid 500x3 100x2 open
load 100 12        over-slip
take asha 1700     over-day
take asha 2500     1300
take asha 1400     no-notes
left asha          1
take ravi 750      1300
notes 500          3000
total
day
left asha
```

Doosre sample mein 700 ka plan ek 500 aur ek 200 hai. Doosra push jam hota hai, isliye tray wapas khinchi jaati hai. Card ke paas ab bhi 4400 hain, machine mein ab bhi 1700.

## Samasya samjho

- Limits ko sirf numbers chahiye, plan ko sirf cassettes, aur feeder ko sirf aakhri kadam chhoota hai.
- Sabse bada note hamesha sahi nahi: kabhi count kam karna padta hai taaki baaki ban sake.
- Cassette apne notes aur block dono jaanti hai, aur `load` dono ko theek karta hai.

> **Note:** Feeder bahar se diya jaata hai, isliye test use jab chahe jam kar sakta hai aur uski calls padh sakta hai.

## Hal tak pahuncho

### Example 1: gaon ke mele ki machine

Usme do 500 aur chaar 200 hain; 1100 maange gaye. Do 500 ke baad 100 bachta hai, jo kisi se nahi banta. Ek 500 ke baad 600 bachta hai, yaani teen 200. Plan hai 500 ek baar aur 200 teen baar. 200 jam ho jaaye to 500 bhi wapas jaata hai.

**Kyun ye example?** Tray khulne tak ye sab sirf ek khayal hai, isliye hisaab kabhi galat hua hi nahi.

### Brute force

Sabse bade notes turant push karo aur dekho kya bacha. 100 bachne par machine atak jaati hai aur do notes tray mein pade hain.

### Optimal

`withdraw` ko limits, plan, feeder aur hisaab mein baanto. Plan ek private method hai jo kuch nahi badalta. Feeder wala method true ya false batata hai. Notes aur card ka din sirf true ke baad badalte hain.

```text
  CashMachine ------------------------> «interface» Feeder
  load, withdraw, newDay                 push(value, count)
  notesLeft, total, leftToday            present(), pullBack()
     |              |                          ^
     | value ->     | card -> paid today       |
     v              v                    the program's feeder:
  Cassette        { asha: 1200 }         writes down each call,
  notes, blocked                         jams when it is told to
  load(count)

  withdraw:  limits -> plan -> feeder -> books
```

## Code likho

Ek `CashMachine` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(v · a · n) for a withdrawal, a the amount in tens, n the notes of a value hai aur extra space O(v · a) hai.

Aam galti: Pehle notes kam karna aur jam par wapas jodna. Kabhi na kabhi ek jagah chhoot jaati hai, aksar card ki limit.

**Jo fail ho sakta hai use pehle karo, phir likho ki ho gaya.**
