## Samasya

**Dukaan region ke naam se ek factory chune aur poora kit usi se le.**

```text
Input               Output
7                   1
north delhi         2
south kochi         diya laddu-6 shubh-diwali-asha
pack delhi asha 6   102
pack kochi ravi 6   180
open 1
price 1
price 2
```

Delhi ka kit 30 aur 72 ka hai, matlab 102. Kochi ka kit 80 aur 100 ka hai, matlab 180. Hisse kabhi mix nahi hote.

## Samasya samjho

- `KitFactory` teen cheezein banati hai jo saath ki hain. Dukaan koi ek hissa alag se nahi chunti.
- Daam ka niyam sweet ka hai: free pieces ek class ka, shuru hue hisse doosri ka.
- Region ko nayi factory mil sakti hai, par pack kiya hua kit poora ho chuka hai.

> **Note:** Region se factory tak ka map ek registry hai. Usme banane wale hain, bana hua maal nahi.

## Hal tak pahuncho

### Example 1: ek region, ek din mein do suppliers

Jaipur north se shuru hota hai aur 2 laddu wala kit 30 aur 24 ka hai, matlab 54. Phir jaipur south ban jaata hai. 2 pieces wala agla kit 80 aur 50 ka hai, matlab 130, aur pehla ab bhi 54 ka hai.

**Kyun ye example?** Isse banane ka waqt aur poochhne ka waqt alag dikhte hain.

### Brute force

Kit mein region ka naam rakho aur `price` mein, `open` mein aur card ke liye uspar `if` likho. Teen regions matlab har jagah teen branches. Jo region program chalte hue juda uski koi branch nahi hai.

### Optimal

Lamp, sweet aur card ki classes likho, aur har family ke liye ek factory class. `KitShop` factories ka map aur kits ki list rakhti hai. `pack` factory ko ek baar dhoondhta hai aur teeno hisse usi se leta hai. Uske baad kit apne objects ke saath akela kaam karta hai. Naya region matlab nayi factory, aur dukaan nahi badalti.

```text
  KitShop ----- region ----> «interface» KitFactory
  addRegion, pack             makeLamp, makeSweet, makeCard
  addSweets, price, open        ^         ^          ^
     |                          |         |          |
     | 0..*                NorthKits  SouthKits  OwnKits (the program's)
     v
    Kit ---> Lamp   Diya, Vilakku
        ---> Sweet  Laddu, MysorePak
        ---> Card   Greeting
```

## Code likho

Ek `KitShop` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for each command hai aur extra space O(r + k) for r regions and k kits hai.

Aam galti: Kit mein naam rakhna aur factory ko baad mein phir dhoondhna. Tab koi region ki factory badle to pack kiye hue kit ka daam bhi badal jaata hai.

**Factory ko ek baar dhoondho, banate waqt, aur jo usne banaya use rakh lo.**
