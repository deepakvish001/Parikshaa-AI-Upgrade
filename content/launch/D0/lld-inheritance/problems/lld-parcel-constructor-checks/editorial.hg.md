## Samasya

**Aise parcel banao jinka parent wala hissa jaancha aur number kiya ja chuka ho, phir child apni value dekhe.**

```text
Input         Output
5             1 120
plain 3       2 140
fragile 2 4   refused layers
fragile 2 1   4 90
cold 1 10     refused weight
plain 31
```

Number 3 teesre parcel ke parent hisse ne liya. Phir child ne use refuse kiya, aur agle parcel ko 4 mila.

## Samasya samjho

- Weight ka niyam ek hi baar hai, `Parcel` mein.
- Number tabhi liya jaata hai jab weight sahi ho.
- Refuse hua parcel hota hi nahi: constructor throw karta hai aur object kisi ko nahi milta.

> **Note:** Java, C++ aur JavaScript parent ka constructor pehle chalate hain, child ke fields uske baad. Python mein wo call tum khud likhte ho, pehli line mein.

## Hal tak pahuncho

### Example 1: naye desk par `gift 5 1 0`

`GiftParcel` `FragileParcel` ko call karta hai, wo `Parcel` ko. Weight 5 sahi hai aur number 1 le liya jaata hai. Wapas `FragileParcel` mein 1 layer kam hai, isliye `layers` throw hota hai. 0 wale ribbon ko koi dekhta hi nahi.

**Kyun ye example?** Jaanch family mein upar se neeche chalti hai aur pehli galat value par ruk jaati hai.

### Brute force

Weight ki jaanch aur number lena har child mein copy karo. Jaldi hi ek copy pehle number leti hai, doosri pehle jaanchti hai, aur ek kism ke liye desk ki ginti galat hai.

### Optimal

Parent ka constructor parent hissa poora banata hai: jaanch, phir number. Child pehle use call karta hai, apni ek value jaanchta hai aur rakhta hai. `charge` ka roop bhi wahi hai, parent ka charge aur thoda zyada.

```text
    «interface»
      Desk <-------- Parcel
    nextNumber     1. check weight, 2. take a number
                   number, charge
                   ^            ^
                   |            |
           FragileParcel    ColdParcel
           3. check layers  3. check hours
                   ^
                   |
           GiftParcel (the program's)
           4. check ribbon
```

## Code likho

Ek `Parcel` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for a parcel hai aur extra space O(1) for a parcel hai.

Aam galti: Parent ko call karne se pehle child ki value jaanchna, ya parent ko call hi na karna. Tab `Parcel` ke niyam har parcel par lagu nahi rehte.

**Har class wo jaanche jo uska apna hai, parent pehle.**
