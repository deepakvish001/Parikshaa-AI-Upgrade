## Samasya

**Type ki hui kitni entries asli date nahi hain, aur asli wali calendar order mein kya hain?**

```text
Input        Output
2            1 2024-01-02 2024-03-09 2024-03-15
4            2 NONE
15/03/2024
02/01/2024
31/04/2024
09/03/2024
2
31-31-2024
pending
```

Pehle counter par `31/04/2024` hota hi nahi, to galat ginti 1 hai aur baaki teen date ke order mein aati hain. Doosre counter par kuch bhi form se match nahi karta, to `2 NONE` print hota hai.

## Samasya samjho

- Form fixed hai: pehle day, phir month, phir 4 digit ka year.
- Jo date dekhne mein theek lage wo bhi ho sakta hai hoti na ho.
- Order calendar wala maanga hai, text wala nahi.

> **Note:** ek hi column mein sahi aur galat values saath ho sakti hain.

## Hal tak pahuncho

### Example 1: teen parchi wala counter

`5/3/2024`, `40/1/2024` aur `2/11/2023` lo. Format ke saath pehli 5 March 2024 hai, doosri mein 40 tareekh hoti nahi to wo `NaT` ban jaati hai, aur teesri 2 November 2023 hai. Ek entry galat hai. Sort ke baad November 2023, March 2024 se pehle aata hai.

**Kyun ye example?** pehli entry ko 3 May bhi padha ja sakta tha, aur text sort karte to `2/11/2023` galat wajah se pehle aata.

### Brute force

Har entry ko `/` par todo, dekho ki sahi lambai ke teen number hisse hain, aur date banane ki koshish karo. Chalta hai, sort ke saath `O(k log k)` lagta hai, par checks kai lines ke hain aur galti aasaan hai.

### Optimal

`format="%d/%m/%Y"` ke saath `pd.to_datetime` poore column ka form aur calendar ek saath check karta hai. `errors="coerce"` har failure ko `NaT` bana deta hai, program rukta nahi. `isna().sum()` failures ginta hai, `dropna()` unhe hatata hai, `sort_values()` asli dates ko order karta hai, aur `dt.strftime` print ke liye text banata hai.

## Code likho

Input padho, `check_dates` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k log k) hai aur extra space O(k) hai.

Aam galti: format na dena. Tab pandas pehli value dekh kar guess karta hai, aur `05/03/2024` chupchaap 3 May ban sakta hai.

**Date ka format pata ho to pandas ko hamesha batao.**
