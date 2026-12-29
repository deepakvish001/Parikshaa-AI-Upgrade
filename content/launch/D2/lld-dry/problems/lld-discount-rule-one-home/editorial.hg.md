## Samasya

**Teen kaam ek hi rule object share karen, aur purane bill apna rule rakhen.**

```text
Input            Output
8                320
bulk 300 20      1
add rice 400 1   0
cart             320
checkout         320
cart             0
paid 1
refund 1 rice
paid 1
```

400, 300 ki limit tak pahunchta hai, isliye 80 kam hote hain aur cart aur bill dono ka jawab 320 hai. Rice ke bina bill ka saamaan 0 ka hai, isliye poore 320 wapas jaate hain.

## Samasya samjho

- Ek hi sawaal teen jagah poochha jaata hai: is rule mein in lines ka price.
- Rule badal sakta hai, par bill ek vaada hai jo ho chuka.
- Refund diye gaye paise ko bache saamaan ke price se milata hai.

> **Note:** Rule yahan strategy hai: ek object jo diya jaata hai aur badla ja sakta hai.

## Hal tak pahuncho

### Example 1: offer ke aakhri din ki kirana dukaan

Rule 200 se 25 % ka hai. Rice 180 ka aur tea 40 ki, kul 220, aur 165 diye gaye. Phir shop 100 se 10 % par aa jaata hai. Tea wapas aati hai. Bill ke rule mein akela rice 180 ka hai, diye gaye 165 se zyada, isliye 0 milta hai.

**Kyun ye example?** Yahan do jaal ek saath hain: badla hua rule aur khoya hua discount.

### Brute force

Teeno copy rakho aur har offer par sab badlo. Pehli bhooli hui copy se cart ek price batata hai aur refund doosra leta hai. Program ke `FlatRule` ki to koi sunta hi nahi.

### Optimal

`price(lines, rule)` ek baar likha hai. `Shop` aaj ka rule rakhta hai aur aage deta hai. `Bill` checkout par rule rakh leta hai, isliye refund ka jawab khud de sakta hai. Naye tarah ka rule matlab nayi class, aur kuch nahi badalta.

```text
   Shop -----------------------> «interface» DiscountRule
    changeRule, add       1       amountOff(goods)
    cartTotal, checkout             ^           ^
    paid, refund                    |           |
     |                          BulkRule     FlatRule
     | 0..*                        ^      (the program's own)
     v                             |
   Bill ---------------------------+
    lines, paid, rule      1   the rule of the day it was made

   price(lines, rule): used by cartTotal, checkout and refund
```

## Code likho

Ek `Shop` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k) for a question about k lines hai aur extra space O(all lines) hai.

Aam galti: Zyada share karna: purane bill ko shop ka aaj ka rule padhne dena. Code chhota hai, aur kal ke customer ko galat paisa milta hai.

**Rule ek baar likho, aur har bill ko yaad rakhne do ki use kaun sa rule mila tha.**
