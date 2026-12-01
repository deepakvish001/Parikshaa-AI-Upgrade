## Samasya

**2 card numbers `a` aur `b` (har ek −10^9 se 10^9 tak). Agar dono even hain ya dono odd hain to `SAME` chhapo, warna `DIFFERENT` chhapo.**

```text
Input:  14 -6
Output: SAME
```

Rule hai "dono ye, ya dono wo". Yaani `||` se jude 2 groups, aur har group 2 checks ka ek `&&` hai. Logic chhota hai. Jaal remainder me hai: negative odd number ke liye C, C++, Java ya JavaScript me `% 2` 1 nahi deta.

## Samasya samjho

**Input.** Ek line me 2 poore numbers. Starter ne unhe pehle se `int` variables `a` aur `b` me padh liya hai.

- Kya 0 even hai? **Haan.** 0 % 2, 0 hai. Isliye `0 0` `SAME` hai, aur `0 7` `DIFFERENT` hai.
- Kya numbers negative ho sakte hain? **Haan.** -6 even hai aur -7 odd hai, bilkul 6 aur 7 ki tarah.
- `-7 % 2` kya hai? C, C++, Java aur JavaScript me ye `-1` hai. Remainder baayein number ka sign rakhta hai. Python me ye 1 hai. Isliye `% 2 == 1` odd ka safe test nahi hai.
- Kya `int` kaafi hai? **Haan.** Hum sirf `% 2` lete hain. Kuch bada nahi hota.

**Output.** Ek line par ek shabd: `SAME` ya `DIFFERENT`.

**Process.** Tay karo ki dono even hain ya nahi. Tay karo ki dono odd hain ya nahi. Agar koi bhi true hai, `SAME` chhapo.

> **Note:** Safe tests hain even ke liye `x % 2 == 0` aur odd ke liye `x % 2 != 0`. Dono sirf poochhte hain "kya remainder 0 hai?", aur 0 ka koi sign nahi hota. Tab negative numbers aapko dhokha nahi de sakte.

## Hal tak pahuncho

Chalo kuch jodiyan haath se check karte hain.

**Udaharan 1:** `14 -6` → `SAME`

Kyun ye example? Ye pehla sample hai. 14 % 2, 0 hai aur -6 % 2, 0 hai, isliye dono even hain. Pehla group true hai, isliye `||` true hai aur doosre group ki zaroorat nahi.

**Udaharan 2:** `-7 12` → `DIFFERENT`

Kyun ye example? Ye doosra sample hai. -7 % 2 `-1` hai, 0 nahi, isliye -7 odd hai. 12 even hai. Na dono even, na dono odd: dono groups false hain.

**Udaharan 3:** `-3 -5` → `SAME`

Kyun ye example? Dono odd hain, aur dono negative. C++ me -3 % 2 `-1` hai aur -5 % 2 `-1` hai. Jo program odd ko `% 2 == 1` se test karta hai use na koi number odd milta hai na even. Wo neeche gir jaata hai aur `DIFFERENT` chhapta hai.

**Udaharan 4:** `3 5` → `SAME`

Kyun ye example? Dono odd hain. Jo program sirf "dono even" check karta hai wo yahan `DIFFERENT` chhapta hai. Dono samples us program ko pass kar dete hain, kyunki ek `SAME` wala sample even hai. Isi liye tests me ek dono-odd jodi honi chahiye.

**Observations.**

- Jodiyon ki bilkul 4 kismein hain: even-even, odd-odd, even-odd, odd-even. Pehli 2 `SAME` hain.
- Number tabhi odd hai jab wo even nahi hai. Isliye `x % 2 != 0` wahi hai jo `!(x % 2 == 0)`.
- `SAME` ka matlab hai "a aur b ka is sawaal ka ek hi jawab hai: kya ye even hai?".

### Brute force

Aakhri digit dekho. Poora number tabhi even hai jab uska aakhri digit 0, 2, 4, 6 ya 8 ho. Number ka size use karo, taaki minus sign beech me na aaye:

```text
READ a, b
aEven ← last digit of abs(a) is one of 0 2 4 6 8
bEven ← last digit of abs(b) is one of 0 2 4 6 8
IF aEven == bEven:
    PRINT "SAME"
ELSE:
    PRINT "DIFFERENT"
```

Ye sahi hai aur negative remainder se bachta hai. Par ye ek digit padhne ke liye number ko text me badalta hai, jo itne chhote sawaal ke liye dheema aur ghumaavdaar hai.

### Optimal

```text
READ a, b
bothEven ← (a % 2 == 0) AND (b % 2 == 0)
bothOdd  ← (a % 2 != 0) AND (b % 2 != 0)
IF bothEven OR bothOdd:
    PRINT "SAME"
ELSE:
    PRINT "DIFFERENT"
```

C++ ya Java ki ek line me ye `if ((a % 2 == 0 && b % 2 == 0) || (a % 2 != 0 && b % 2 != 0))` hai. Pehle sample par `bothEven` true hai. Doosre par dono groups false hain.

**Ek galat mod: `% 2 == 1`.** Ye line sahi lagti hai:

```text
a % 2 == 1 && b % 2 == 1 || a % 2 == 0 && b % 2 == 0
```

Grouping theek hai, kyunki `&&` `||` se pehle chalta hai. Bug 1 me hai. C++ aur Java me -3 % 2 `-1` hai. Isliye `-3 -5` ke liye odd group false hai, even group false hai, aur program `DIFFERENT` chhapta hai. Ye dono samples aur sirf positive odd numbers wale har test ko pass kar leta hai. Sirf negative odd number bug dikhata hai.

> **Note:** Python `-7 % 2 == 1` deta hai, kyunki uska `%` daayein side ka sign follow karta hai. Isliye `== 1` wala bug Python me test karte waqt chhup jaata hai aur C++ me submit karte waqt dikhta hai. Har language me `!= 0` likho aur ye fark matter karna band kar deta hai.

**Ek aur galat mod: remainders compare karna.** `a % 2 == b % 2` hoshiyaari lagta hai. `-7 5` ke liye remainders `-1` aur 1 hain, isliye ye `DIFFERENT` chhapta hai, par dono odd hain.

**Ek chhota galat mod.** Sirf "dono even", koi odd group nahi. `3 5` `DIFFERENT` chhapta hai. Rule phir se padho: usme 2 groups hain, isliye code ko 2 groups chahiye.

## Code likho

Submit se pehle ye check karo:

- Kya odd `% 2 != 0` se test hota hai, kabhi `% 2 == 1` se nahi?
- Kya 2 groups hain, dono-even aur dono-odd?
- Kya har group ek `&&` hai, aur groups `||` se jude hain?
- Kya aapne `-3 -5` jaisi negative odd numbers ki jodi try ki?
- Kya aap `SAME` aur `DIFFERENT` capital letters me chhapte ho?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko sample `14 -6` par dry-run karte hain.

[[visual:parity-dry-run]]

| Step | a | b | both_even | both_odd |
|---|---|---|---|---|
| read | 14 | -6 | – | – |
| even | 14 | -6 | true | – |
| odd | 14 | -6 | true | false |

Phir `both_even || both_odd` true hai, aur `SAME` chhapta hai.

**Time complexity (samay) kya hai?** O(1). 4 remainders aur kuch comparisons. Brute force bhi O(1) hai, kyunki 10^9 tak ke number me zyada se zyada 10 digits hote hain.

**Space complexity kya hai?** O(1): 2 numbers aur 2 flags.

**Dilchasp observations.**

- 2 numbers ki parity tabhi same hai jab unka difference even ho. Isse ek aur one-line test milta hai, `(a - b) % 2 == 0`, aur ye negative numbers ke saath bhi chalta hai, kyunki ye sirf 0 se compare karta hai.
- Rule "dono A ya dono not A" ek aam shape hai. Signs ke liye ye phir dikhega: "dono positive ya dono negative".
- `!= 0` aur `== 0` hi aise remainder tests hain jinhe sign se kabhi fark nahi padta.

**Aam galtiyan.**

- Odd ke liye `% 2 == 1`, jo C, C++, Java aur JavaScript me negative odd numbers par fail hota hai.
- Dono-odd group chhod dena.
- `a % 2 == b % 2`, jo `-1` aur 1 ko alag maanta hai.
- Groups ke beech `&&`, jo kabhi true nahi ho sakta, kyunki koi number even aur odd dono nahi ho sakta.

> **Note:** Jab negative numbers allowed hon aur aap `%` use karo, submit se pehle hamesha kam se kam ek negative odd input try karo. Yahi input sabse zyada code todta hai.

**Related problems.** `outside-range-not` ek range par `!` aur De Morgan ka niyam use karta hai. `safe-divide-check` bhi `%` use karta hai, ek guard ke saath taaki kabhi 0 se divide na ho.

**Interview follow-up.** Kaise check karoge ki 3 numbers `a`, `b`, `c` sabki parity same hai? Har group ko badhao: `(a % 2 == 0 && b % 2 == 0 && c % 2 == 0) || (a % 2 != 0 && b % 2 != 0 && c % 2 != 0)`. Aage ka sawaal: kya difference wale idea se kam checks me kar sakte ho?

**Odd ke liye `% 2 != 0` likho, aur har group ko apna `&&` do.**
