## Samasya

**Hamari chart class `len`, `in`, `[]` aur `for` loop ka jawab kaise de?**

```text
Input       Output
8           yes
book A 12   yes
book A 5    no
book A 12   5
get A 0     12
get A -1    5 12
all A       no
has B 5     none
get A 2
```

12 ko doosri baar book karne par `no` aata hai. Booked berths order mein 5 aur 12 hain, to position 0 par 5 aur -1 par 12. Coach B mein kuch nahi, aur position 2 hai hi nahi.

## Samasya samjho

- Positions berth number ke hisaab se hain, booking ke time se nahi.
- Har coach ko apna berths ka set chahiye.
- Na milne wali position par `IndexError` raise ho, koi value return na ho.

> **Note:** sirf `__getitem__` ke saath `for` loop position 0, 1, 2 maangta jaata hai jab tak `IndexError` na aaye.

## Hal tak pahuncho

### Example 1: beech ka cancel

30, 10 aur 20 book karo. Sorted hokar 10, 20, 30, to `chart[1]` 20 hai. 20 cancel karo; ab `chart[1]` 30 hai, `len` 2 hai aur `20 in chart` false hai. Loop position 0 aur 1 padhta hai, phir position 2 raise karti hai aur loop khatam.

**Kyun ye example?** isse dikhta hai ki cancel ke baad positions apne aap khisakti hain.

### Brute force

80 flags rakho aur har sawaal par sabko chalo, zyada se zyada 3000 baar 80 steps. Speed theek hai par program us par `len`, `in` ya `[]` use nahi kar sakta.

### Optimal

`__init__` mein set banao, to har chart ka apna set hoga. `__len__` uska size lautata hai aur `__contains__` usme dekhta hai, dono turant. `__getitem__` set ko sort karke list ko index karta hai: list negative position khud sambhalti hai aur ant ke bahar `IndexError` deti hai. Zyada se zyada 80 berths par sort sasta hai.

## Code likho

Ek `BerthChart` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * 80 log 80) hai aur extra space O(80) hai.

Aam galti: class body mein `booked = set()` likhna, jisse dono coaches ek hi set share karte hain.

**Special methods se tumhari class built-in containers ki bhasha bolti hai.**
