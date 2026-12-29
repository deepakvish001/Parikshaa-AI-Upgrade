## Samasya

**Bill ko apna tax us table se nikalne do jo koi bhi use de.**

```text
Input            Output
7                yes
rate food 5      yes
rate toys 18     no
add 1 food 110   50
add 1 toys 250   410
add 1 gold 900
tax 1
total 1
```

Table food ke liye 5 % aur toys ke liye 18 % kehta hai. Tax 5 aur 45 hain, isliye 50. Gold pata nahi, isliye mana, aur total 110 + 250 + 50 = 410 hai.

## Samasya samjho

- Rates table tay karta hai, aur bill kaise judega ye calculator tay karta hai. Ye do kaam hain, isliye do classes.
- Table zinda rehta hai aur badal sakta hai. Isliye cheez ko category ke saath rakhte hain, aur rate baad mein poochte hain.
- Dono calculators wahi rates dekhte hain, ek unme se holiday table ke raaste.

> **Note:** Class ko uski zaroorat ki cheez bahar se dena dependency injection kehlata hai. Constructor iska aam darwaza hai.

## Hal tak pahuncho

### Example 1: tyohaar ke din ek stationery ki dukaan

Pens par 12 % hai. 150 ka ek pack calculator 2 mein judta hai. Holiday table 6 kehta hai, isliye tax 9 hai. Phir dukaan pens ko 18 kar deti hai. Holiday table 9 kehta hai, aur usi pack ka tax 13 hai.

**Kyun ye example?** Pack ek hi baar juda, phir bhi uska tax table ke saath chalta hai.

### Brute force

Rates calculator ke andar likh do. Pehla naya rate aane tak sahi hai. Holiday ke liye poori class ki copy banani padegi.

### Optimal

Constructor ek `TaxTable` leta hai aur rakhta hai. `add` usse ek baar poochta hai ki category pata hai ya nahi. `tax` har cheez ke liye phir poochta hai. Calculator ke andar `RateTable` shabd kabhi nahi aata, isliye koi bhi table chalta hai.

```text
   BillCalculator ---------------> «interface»
   table, things                    TaxTable
   add, tax, total                  rate(category)
                                      ^      ^
                                      |      |
                               RateTable    HolidayTable
                               setRate      (the program's)
```

## Code likho

Ek `BillCalculator` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) for a question hai aur extra space O(n) hai.

Aam galti: `BillCalculator` ke andar `new RateTable()` likhna. Tab bahar se koi rates nahi badal sakta, aur test use chhota sa table nahi de sakta.

**Jo chahiye use khud mat banao, constructor mein maango.**
