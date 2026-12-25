## Samasya

**Errors ka parivaar kaise banate hain aur har member ko sahi clause se kaise pakadte hain?**

```text
Input                        Output
5                            desk
raise BedDirtyError          order
raise StockOutError          ok
raise none                   crash ValueError
raise ValueError             yes
is BedDirtyError WardError   ward 2
```

`BedDirtyError` ko `except BedError` pakadta hai, jawab `desk`. `StockOutError` par `order`. `ValueError` kisi clause se match nahi karta, isliye `crash ValueError` print hota hai. Sirf pehle do `WardError` objects hain, to aakhri line `ward 2`.

## Samasya samjho

- "Sabse sateek" matlab error ke upar sabse paas wali class jiska rule hai.
- Nayi subclass ko naya code nahi chahiye: parent ka clause use pakad leta hai.
- Dono parivaaron ke bahar wale errors nigalne nahi hain.

> **Note:** `issubclass(A, A)` true hai, yaani class apni hi subclass ginti hai.

## Hal tak pahuncho

### Example 1: ek subclass jiska naam function ne kabhi nahi suna

Program `OxygenError` raise karta hai, jo `BedError` ka child hai. `IsolationFullError` wala clause match nahi karta, `BedFullError` bhi nahi. `except BedError` match karta hai, to jawab `desk`, jabki `OxygenError` naam `triage` mein kahin nahi.

**Kyun ye example?** match naam se nahi, inheritance se tay hota hai.

### Brute force

Sab kuch pakdo aur `type(e).__mro__` mein, yaani class aur uske saare parents ki list mein, table ka pehla naam dhundo. Chalta hai, par jo errors maange nahi wo bhi pakadta hai aur unhe dobara raise karna padta hai, aur jahan Python classes compare kar sakta hai wahan naam compare karta hai.

### Optimal

Har class ko bracket mein parent ke saath aur khaali body ke saath likho. `triage` mein clauses gehre se general tak rakho: `IsolationFullError`, `BedFullError`, `BedError`, phir `StockOutError`, `MedicineError`, phir `WardError` aur `LookupError`. Python pehla match leta hai. `Exception` ka koi clause nahi, isliye baaki errors khud nikal jaate hain.

## Code likho

Input padho, `triage` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: `except BedError` ko sabse upar rakhna. Tab har full-bed error usi se match hota hai aur neeche wale clauses kabhi nahi chalte.

**Sateek pehle, general baad mein, aur sirf wahi pakdo jise sambhal sakte ho.**
