**Block** `{` aur `}` ke beech ki lines ka group hai. `if` poore block ko control karta hai.

C++ aur Java block me ek hi line ho to braces chhodne dete hain:

```text
if (age < 12)
    pay = price / 2;
```

**Abhi aisa mat karo.** Baad me doosri line jodi to sirf pehli `if` ki hogi, chahe indentation dono ko andar dikhaaye:

```text
if (age < 12)
    pay = price / 2;
    cout << "child" << "\n";     // runs for EVERY age
```

**Is course ka niyam: hamesha braces likho.** Andar ki lines ek Tab andar rakho taaki ek nazar me dikhe ki `if` kin lines ko control karta hai.
